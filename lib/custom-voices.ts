import { readdirSync, statSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { VoiceLanguage } from "@/config/voices";
import { ELEVENLABS_API_BASE } from "@/lib/elevenlabs/config";
import { describeUpstreamError, UpstreamError } from "@/lib/elevenlabs/client";

const VOICE_DIR = path.join(process.cwd(), "public", "voice");
const CACHE_PATH = path.join(process.cwd(), "data", "custom-voice-clones.json");
const ALLOWED_EXTENSIONS = new Set([".mp3", ".wav", ".m4a", ".ogg", ".flac"]);
const CLONE_NAME_PREFIX = "MVL Custom - ";

export type CustomVoiceOption = {
  voiceId: string;
  label: string;
  languages: VoiceLanguage[];
  previewUrl: string;
};

type CloneCacheEntry = {
  voiceId: string;
  signature: string;
  clonedAt: string;
};

type CloneCache = Record<string, CloneCacheEntry>;

const MIME_TYPES: Record<string, string> = {
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".ogg": "audio/ogg",
  ".flac": "audio/flac",
};

function isAllowedFileName(fileName: string): boolean {
  return ALLOWED_EXTENSIONS.has(path.extname(fileName).toLowerCase());
}

export function listCustomVoices(supportsBengali: boolean): CustomVoiceOption[] {
  const languages: VoiceLanguage[] = supportsBengali ? ["bn", "en"] : ["en"];
  let entries: string[];
  try {
    entries = readdirSync(VOICE_DIR);
  } catch {
    return [];
  }
  return entries
    .filter((name) => isAllowedFileName(name))
    .map((name) => ({
      voiceId: name,
      label: path.basename(name, path.extname(name)),
      languages,
      previewUrl: `/voice/${encodeURIComponent(name)}`,
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function resolveCustomVoiceFile(voiceId: string): string | null {
  const baseName = path.basename(voiceId);
  if (baseName !== voiceId || !isAllowedFileName(baseName)) return null;
  const filePath = path.join(VOICE_DIR, baseName);
  try {
    return statSync(/*turbopackIgnore: true*/ filePath).isFile() ? filePath : null;
  } catch {
    return null;
  }
}

async function readCache(): Promise<CloneCache> {
  try {
    const raw = await readFile(CACHE_PATH, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? (parsed as CloneCache) : {};
  } catch {
    return {};
  }
}

async function writeCache(cache: CloneCache): Promise<void> {
  await mkdir(path.dirname(CACHE_PATH), { recursive: true });
  await writeFile(CACHE_PATH, JSON.stringify(cache, null, 2));
}

function readErrorCode(body: unknown): string | undefined {
  if (typeof body !== "object" || body === null) return undefined;
  const detail = (body as Record<string, unknown>).detail;
  if (typeof detail === "object" && detail !== null) {
    const record = detail as Record<string, unknown>;
    if (typeof record.code === "string") return record.code;
    if (typeof record.type === "string") return record.type;
    return undefined;
  }
  return typeof detail === "string" ? detail : undefined;
}

async function cloneVoice(filePath: string, apiKey: string): Promise<string> {
  const fileName = path.basename(filePath);
  const displayName = `${CLONE_NAME_PREFIX}${path.basename(fileName, path.extname(fileName))}`;
  const buffer = await readFile(filePath);
  const extension = path.extname(fileName).toLowerCase();

  const form = new FormData();
  form.append("name", displayName);
  form.append("files", new Blob([buffer], { type: MIME_TYPES[extension] }), fileName);

  let response: Response;
  try {
    response = await fetch(`${ELEVENLABS_API_BASE}/v1/voices/add`, {
      method: "POST",
      headers: { "xi-api-key": apiKey },
      body: form,
      cache: "no-store",
      signal: AbortSignal.timeout(120_000),
    });
  } catch {
    throw new UpstreamError(503, "ElevenLabs is temporarily unavailable. Please try again later.");
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    body = undefined;
  }

  if (!response.ok) {
    const code = readErrorCode(body);
    throw new UpstreamError(response.status, describeUpstreamError(response.status, code), code);
  }

  const voiceId =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>).voice_id
      : undefined;
  if (typeof voiceId !== "string" || !voiceId) {
    throw new UpstreamError(502, "ElevenLabs did not return a cloned voice ID.");
  }
  return voiceId;
}

export async function getOrCreateClonedVoiceId(voiceId: string, apiKey: string): Promise<string> {
  const filePath = resolveCustomVoiceFile(voiceId);
  if (!filePath) {
    throw new UpstreamError(400, "This custom voice file was not found in public/voice.");
  }

  const stat = statSync(/*turbopackIgnore: true*/ filePath);
  const signature = `${stat.size}:${Math.round(stat.mtimeMs)}`;
  const cache = await readCache();
  const cached = cache[voiceId];
  if (cached?.voiceId && cached.signature === signature) {
    return cached.voiceId;
  }

  const clonedVoiceId = await cloneVoice(filePath, apiKey);
  cache[voiceId] = { voiceId: clonedVoiceId, signature, clonedAt: new Date().toISOString() };
  await writeCache(cache);
  return clonedVoiceId;
}
