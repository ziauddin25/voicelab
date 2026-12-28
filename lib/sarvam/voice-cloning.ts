import { SARVAM_API_BASE, SARVAM_OUTPUT_CODEC } from "@/lib/sarvam/config";
import { SarvamError } from "@/lib/sarvam/client";

export const SARVAM_CLONE_MAX_FILE_BYTES = 50 * 1024 * 1024;
export const SARVAM_CLONE_MAX_TEXT_CHARS = 1000;
export const SARVAM_CLONE_MAX_NAME_CHARS = 100;
export const SARVAM_CLONE_LANGUAGES = ["bn-IN", "en-IN"] as const;

export type SarvamCloneLanguage = (typeof SARVAM_CLONE_LANGUAGES)[number];

export const SARVAM_CLONE_FILE_TYPES: Record<string, string> = {
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".flac": "audio/flac",
  ".opus": "audio/opus",
  ".ogg": "audio/ogg",
  ".mulaw": "audio/mulaw",
  ".alaw": "audio/alaw",
};

export type SarvamUploadedFile = {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
};

export type SarvamClonedVoice = {
  voiceId: string;
  name: string;
  language: string;
  status: string;
  source: string;
  createdAt: string;
  hasPreview: boolean;
  gender?: string | null;
  accent?: string | null;
  descriptor?: string | null;
  sampleDurationSeconds?: number | null;
};

export type SarvamVoiceDetail = SarvamClonedVoice & {
  referenceText?: string | null;
  previewAudioUrl?: string | null;
  referenceAudioUrl?: string | null;
};

export type SarvamCreateVoiceResult = {
  voiceId: string;
  status: string;
  referenceText?: string | null;
  backgroundNoiseRemoved?: boolean;
};

export function isSarvamCloneLanguage(value: unknown): value is SarvamCloneLanguage {
  return value === "bn-IN" || value === "en-IN";
}

export function isSarvamVoiceId(value: unknown): value is string {
  return typeof value === "string" && /^svc-[A-Za-z0-9-]{1,128}$/.test(value);
}

export function getSarvamCloneFileMimeType(fileName: string): string | null {
  const dot = fileName.lastIndexOf(".");
  if (dot === -1) return null;
  return SARVAM_CLONE_FILE_TYPES[fileName.slice(dot).toLowerCase()] ?? null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function readFailureReasons(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === "string" && entry.length > 0)
    : [];
}

function readSarvamCloneError(body: unknown): {
  code?: string;
  message?: string;
  failureReasons: string[];
} {
  if (!isRecord(body)) return { failureReasons: [] };
  const error = isRecord(body.error) ? body.error : body;
  return {
    code: readString(error.code) ?? readString(error.type),
    message: readString(error.message) ?? readString(error.detail),
    failureReasons: readFailureReasons(error.failure_reasons),
  };
}

export function describeSarvamCloneError(
  status: number,
  code?: string,
  upstreamMessage?: string,
  failureReasons: string[] = [],
): string {
  const detail = (upstreamMessage ?? "").toLowerCase();
  if (code === "TIER_LIMIT_REACHED" || detail.includes("tier") || detail.includes("saved voices")) {
    return "Your Sarvam plan has reached its saved-voice limit (50 on Starter). Delete an unused cloned voice to free a slot.";
  }
  if (code === "insufficient_quota_error" || status === 402) {
    return "Sarvam account credits or quota are exhausted. Add credits or wait for the quota reset.";
  }
  if (code === "invalid_api_key_error" || code === "authentication_error" || status === 401 || status === 403) {
    return "Sarvam rejected the API key. Check SARVAM_API_KEY and your Sarvam subscription.";
  }
  if (status === 429 || code === "rate_limit_exceeded_error") {
    return "Too many requests to Sarvam. Please wait a moment and try again.";
  }
  if (status === 422) {
    if (code === "VALIDATION_FAILED" || failureReasons.length > 0) {
      const reasons = failureReasons.slice(0, 2).join(" ");
      return reasons
        ? `Sarvam rejected the reference audio: ${reasons} Use a clean 10–15 second, single-speaker WAV or MP3 clip.`
        : "Sarvam rejected the reference audio quality. Use a clean 10–15 second, single-speaker WAV or MP3 clip.";
    }
    return "Sarvam rejected the create form fields. Check the voice name, reference language, and audio file.";
  }
  if (status === 400) {
    if (
      detail.includes("format") ||
      detail.includes("content type") ||
      detail.includes("codec") ||
      detail.includes("audio")
    ) {
      return "Sarvam could not decode this audio file. Upload a WAV, MP3, FLAC, OPUS, AAC, MULAW, ALAW or LINEAR16 clip (M4A is AAC in an MP4 container and may be rejected).";
    }
    if (detail.includes("1000") || detail.includes("text")) {
      return `Sarvam voice cloning accepts at most ${SARVAM_CLONE_MAX_TEXT_CHARS} characters per request.`;
    }
    if (detail.includes("voice_id") || detail.includes("both")) {
      return "Provide exactly one saved Sarvam Custom Voice for generation.";
    }
    return "Sarvam rejected the voice cloning request. Check the audio file, name, language, and script.";
  }
  if (status === 404) {
    return "This cloned voice was not found in your Sarvam workspace.";
  }
  if (status >= 500) {
    return "Sarvam voice cloning is temporarily unavailable. Please try again later.";
  }
  return "Sarvam voice cloning could not complete this request.";
}

async function throwCloneError(response: Response): Promise<never> {
  let details: { code?: string; message?: string; failureReasons: string[] } = {
    failureReasons: [],
  };
  try {
    details = readSarvamCloneError(await response.json());
  } catch {
    details = { failureReasons: [] };
  }
  throw new SarvamError(
    response.status,
    describeSarvamCloneError(response.status, details.code, details.message, details.failureReasons),
    details.code,
  );
}

async function requestCloneApi(
  path: string,
  init: RequestInit,
  apiKey: string,
  timeoutMs: number,
): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(`${SARVAM_API_BASE}${path}`, {
      ...init,
      headers: {
        "api-subscription-key": apiKey,
        ...init.headers,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    throw new SarvamError(503, "Sarvam is temporarily unavailable. Please try again later.");
  }
  if (!response.ok) {
    await throwCloneError(response);
  }
  return response;
}

function parseVoiceEntry(value: unknown): SarvamClonedVoice | null {
  if (!isRecord(value)) return null;
  const voiceId = readString(value.id);
  const name = readString(value.name);
  if (!voiceId || !name) return null;
  return {
    voiceId,
    name,
    language: readString(value.language) ?? "",
    status: readString(value.status) ?? "active",
    source: readString(value.source) ?? "cloned",
    createdAt: readString(value.created_at) ?? "",
    hasPreview: value.has_preview === true,
    gender: typeof value.gender === "string" ? value.gender : null,
    accent: typeof value.accent === "string" ? value.accent : null,
    descriptor: typeof value.descriptor === "string" ? value.descriptor : null,
    sampleDurationSeconds:
      typeof value.sample_duration_seconds === "number" ? value.sample_duration_seconds : null,
  };
}

async function readJsonBody(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new SarvamError(502, "Sarvam returned an unreadable response.");
  }
}

export async function createSarvamVoice(
  apiKey: string,
  input: { file: SarvamUploadedFile; name: string; language: SarvamCloneLanguage },
): Promise<SarvamCreateVoiceResult> {
  const form = new FormData();
  const bytes = Uint8Array.from(input.file.buffer);
  form.append("file", new Blob([bytes], { type: input.file.mimeType }), input.file.fileName);
  form.append("name", input.name);
  form.append("language", input.language);

  const response = await requestCloneApi("/voices/create", { method: "POST", body: form }, apiKey, 180_000);
  const body = await readJsonBody(response);
  const data = isRecord(body) && isRecord(body.data) ? body.data : undefined;
  const voiceId = data ? readString(data.voice_id) : undefined;
  if (!voiceId) {
    throw new SarvamError(502, "Sarvam did not return a cloned voice ID.");
  }
  return {
    voiceId,
    status: readString(data?.status) ?? "saved",
    referenceText: typeof data?.reference_text === "string" ? data.reference_text : null,
    backgroundNoiseRemoved:
      typeof data?.background_noise_removed === "boolean" ? data.background_noise_removed : undefined,
  };
}

export async function listSarvamVoices(apiKey: string): Promise<SarvamClonedVoice[]> {
  const response = await requestCloneApi("/voices?limit=200", { method: "GET" }, apiKey, 30_000);
  const body = await readJsonBody(response);
  const voices = isRecord(body) && isRecord(body.data) && Array.isArray(body.data.voices)
    ? body.data.voices
    : [];
  return voices
    .map(parseVoiceEntry)
    .filter((voice): voice is SarvamClonedVoice => voice !== null && voice.status === "active");
}

export async function getSarvamVoiceDetail(apiKey: string, voiceId: string): Promise<SarvamVoiceDetail> {
  if (!isSarvamVoiceId(voiceId)) {
    throw new SarvamError(400, "Invalid Sarvam Custom Voice ID.");
  }
  const response = await requestCloneApi(
    `/voices/${encodeURIComponent(voiceId)}`,
    { method: "GET" },
    apiKey,
    30_000,
  );
  const body = await readJsonBody(response);
  const data = isRecord(body) && isRecord(body.data) ? body.data : null;
  const voice = data ? parseVoiceEntry(data) : null;
  if (!voice) {
    throw new SarvamError(502, "Sarvam returned an unexpected voice response.");
  }
  return {
    ...voice,
    referenceText: typeof data?.reference_text === "string" ? data.reference_text : null,
    previewAudioUrl: typeof data?.preview_audio_url === "string" ? data.preview_audio_url : null,
    referenceAudioUrl: typeof data?.reference_audio_url === "string" ? data.reference_audio_url : null,
  };
}

export async function deleteSarvamVoice(apiKey: string, voiceId: string): Promise<void> {
  if (!isSarvamVoiceId(voiceId)) {
    throw new SarvamError(400, "Invalid Sarvam Custom Voice ID.");
  }
  await requestCloneApi(
    `/voices/delete/${encodeURIComponent(voiceId)}`,
    { method: "DELETE" },
    apiKey,
    30_000,
  );
}

export async function synthesizeSarvamClonedSpeech(
  apiKey: string,
  input: {
    voiceId: string;
    text: string;
    languageCode: SarvamCloneLanguage;
    pace: number;
  },
): Promise<ArrayBuffer> {
  const form = new FormData();
  form.append("voice_id", input.voiceId);
  form.append("text", input.text);
  form.append("language_code", input.languageCode);
  form.append("pace", String(input.pace));
  form.append("output_audio_codec", SARVAM_OUTPUT_CODEC);

  const response = await requestCloneApi("/voices/clone", { method: "POST", body: form }, apiKey, 120_000);
  const body = await readJsonBody(response);
  const encoded =
    isRecord(body) && typeof body.audio_b64 === "string"
      ? body.audio_b64
      : isRecord(body) && typeof body.audio === "string"
        ? body.audio
        : undefined;
  if (!encoded) {
    throw new SarvamError(502, "Sarvam returned an empty audio response.");
  }
  const audio = Buffer.from(encoded, "base64");
  if (audio.length === 0) {
    throw new SarvamError(502, "Sarvam returned empty audio.");
  }
  return audio.buffer.slice(audio.byteOffset, audio.byteOffset + audio.byteLength) as ArrayBuffer;
}
