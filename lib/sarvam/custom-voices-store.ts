import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { VoiceLanguage } from "@/config/voices";
import { getEnvOrThrow } from "@/lib/config/env";
import { listSarvamVoices, type SarvamCloneLanguage } from "@/lib/sarvam/voice-cloning";

const METADATA_PATH = path.join(process.cwd(), "data", "sarvam-custom-voices.json");

export type SarvamVoiceMetadata = {
  voiceId: string;
  displayName: string;
  fileName: string;
  referenceLanguage: SarvamCloneLanguage;
  referenceText?: string | null;
  backgroundNoiseRemoved?: boolean;
  consentConfirmedAt: string;
  createdAt: string;
};

export type SarvamManagedVoice = {
  voiceId: string;
  label: string;
  languages: VoiceLanguage[];
  name: string;
  language: string;
  status: string;
  source: string;
  createdAt: string;
  hasPreview: boolean;
  previewUrl?: string;
  createdLocally: boolean;
  fileName?: string;
  referenceLanguage?: SarvamCloneLanguage;
  descriptor?: string | null;
};

export async function readSarvamVoiceMetadata(): Promise<Record<string, SarvamVoiceMetadata>> {
  try {
    const raw = await readFile(METADATA_PATH, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, SarvamVoiceMetadata>)
      : {};
  } catch {
    return {};
  }
}

async function writeSarvamVoiceMetadata(
  metadata: Record<string, SarvamVoiceMetadata>,
): Promise<void> {
  await mkdir(path.dirname(METADATA_PATH), { recursive: true });
  await writeFile(METADATA_PATH, JSON.stringify(metadata, null, 2));
}

export async function saveSarvamVoiceMetadata(entry: SarvamVoiceMetadata): Promise<void> {
  const metadata = await readSarvamVoiceMetadata();
  metadata[entry.voiceId] = entry;
  await writeSarvamVoiceMetadata(metadata);
}

export async function updateSarvamVoiceDisplayName(
  voiceId: string,
  displayName: string,
): Promise<SarvamVoiceMetadata | null> {
  const metadata = await readSarvamVoiceMetadata();
  const existing = metadata[voiceId];
  if (!existing) return null;
  const updated: SarvamVoiceMetadata = { ...existing, displayName };
  metadata[voiceId] = updated;
  await writeSarvamVoiceMetadata(metadata);
  return updated;
}

export async function deleteSarvamVoiceMetadata(voiceId: string): Promise<void> {
  const metadata = await readSarvamVoiceMetadata();
  if (!(voiceId in metadata)) return;
  delete metadata[voiceId];
  await writeSarvamVoiceMetadata(metadata);
}

export async function listSarvamManagedVoices(apiKey?: string): Promise<SarvamManagedVoice[]> {
  const key = apiKey ?? getEnvOrThrow("SARVAM_API_KEY");
  const [voices, metadata] = await Promise.all([listSarvamVoices(key), readSarvamVoiceMetadata()]);
  return voices.map((voice) => {
    const local = metadata[voice.voiceId];
    return {
      voiceId: voice.voiceId,
      label: local?.displayName ?? voice.name,
      languages: ["bn", "en"],
      name: voice.name,
      language: voice.language,
      status: voice.status,
      source: voice.source,
      createdAt: local?.createdAt ?? voice.createdAt,
      hasPreview: voice.hasPreview,
      previewUrl: voice.hasPreview
        ? `/api/sarvam-custom-voices/${encodeURIComponent(voice.voiceId)}/preview`
        : undefined,
      createdLocally: Boolean(local),
      fileName: local?.fileName,
      referenceLanguage: local?.referenceLanguage,
      descriptor: voice.descriptor,
    };
  });
}
