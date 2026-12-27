import { ELEVENLABS_API_BASE, OUTPUT_FORMAT } from "@/lib/elevenlabs/config";

export type DiscoveredVoice = {
  voiceId: string;
  name: string;
  category?: string;
  labels?: Record<string, string>;
  previewUrl?: string;
  verifiedLanguages?: { language: string; modelId: string }[];
};

export type SynthesisRequest = {
  apiKey: string;
  modelId: string;
  voiceId: string;
  text: string;
  language: "bn" | "en";
  speed: number;
  supportsSpeed: boolean;
};

export class UpstreamError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = "UpstreamError";
    this.status = status;
    this.code = code;
  }
}

export function describeUpstreamError(status: number, code?: string): string {
  if (code === "paid_plan_required" || code === "voice_not_allowed") {
    return "This voice is an ElevenLabs Voice Library voice and is not available through the API on the Free plan. Upgrade your ElevenLabs plan to use it, or use a premade voice.";
  }
  if (code === "quota_exceeded") {
    return "Your ElevenLabs monthly character quota is exhausted. Wait for the quota reset or upgrade your plan.";
  }
  switch (status) {
    case 401:
    case 403:
      return "ElevenLabs rejected the request. Check ELEVENLABS_API_KEY and ELEVENLABS_MODEL_ID access for your plan.";
    case 402:
      return "ElevenLabs monthly quota is exhausted or this plan does not allow this request.";
    case 404:
      return "The voice or model was not found for this account. Check ELEVENLABS_MODEL_ID and your verified voice allowlist.";
    case 422:
      return "ElevenLabs rejected the request settings. Check the model and voice configuration.";
    case 429:
      return "Too many requests to ElevenLabs. Please wait a moment and try again.";
    default:
      if (status >= 500) {
        return "ElevenLabs is temporarily unavailable. Please try again later.";
      }
      return "ElevenLabs could not complete this request.";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function readErrorCode(body: unknown): string | undefined {
  if (!isRecord(body)) return undefined;
  const detail = body.detail;
  if (isRecord(detail)) {
    return readString(detail.code) ?? readString(detail.type);
  }
  return readString(detail);
}

async function throwUpstreamError(response: Response): Promise<never> {
  let code: string | undefined;
  try {
    code = readErrorCode(await response.json());
  } catch {
    code = undefined;
  }
  throw new UpstreamError(response.status, describeUpstreamError(response.status, code), code);
}

function toPreviewUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.startsWith("https://")) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return url.toString();
  } catch {
    return undefined;
  }
  return undefined;
}

type RawVoice = {
  voice_id?: unknown;
  name?: unknown;
  category?: unknown;
  labels?: unknown;
  preview_url?: unknown;
  verified_languages?: unknown;
};

function mapVoice(raw: RawVoice): DiscoveredVoice | null {
  const voiceId = readString(raw.voice_id);
  if (!voiceId) return null;

  const verifiedLanguages = Array.isArray(raw.verified_languages)
    ? raw.verified_languages.flatMap((entry) => {
        if (!isRecord(entry)) return [];
        const language = readString(entry.language);
        const modelId = readString(entry.model_id);
        return language && modelId ? [{ language, modelId }] : [];
      })
    : undefined;

  const labels = isRecord(raw.labels)
    ? Object.fromEntries(
        Object.entries(raw.labels).filter(
          ([, value]) => typeof value === "string",
        ),
      ) as Record<string, string>
    : undefined;

  return {
    voiceId,
    name: readString(raw.name) || "Unnamed voice",
    category: readString(raw.category),
    labels,
    previewUrl: toPreviewUrl(raw.preview_url),
    verifiedLanguages: verifiedLanguages?.length ? verifiedLanguages : undefined,
  };
}

export async function listAvailableVoices(apiKey: string): Promise<DiscoveredVoice[]> {
  const url = `${ELEVENLABS_API_BASE}/v2/voices?page_size=100`;
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { "xi-api-key": apiKey, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new UpstreamError(503, "ElevenLabs is temporarily unavailable. Please try again later.");
  }

  if (!response.ok) {
    await throwUpstreamError(response);
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new UpstreamError(502, "ElevenLabs returned an unreadable voice list.");
  }

  if (!isRecord(body) || !Array.isArray(body.voices)) {
    throw new UpstreamError(502, "ElevenLabs returned an unexpected voice list.");
  }

  return body.voices.flatMap((item) => {
    if (!isRecord(item)) return [];
    const voice = mapVoice(item);
    return voice ? [voice] : [];
  });
}

export async function synthesizeSpeech(request: SynthesisRequest): Promise<ArrayBuffer> {
  const url = `${ELEVENLABS_API_BASE}/v1/text-to-speech/${encodeURIComponent(request.voiceId)}?output_format=${OUTPUT_FORMAT}`;
  const body: Record<string, unknown> = {
    text: request.text,
    model_id: request.modelId,
    language_code: request.language,
  };

  if (request.supportsSpeed) {
    body.voice_settings = { speed: request.speed };
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "xi-api-key": request.apiKey,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(90_000),
    });
  } catch {
    throw new UpstreamError(503, "ElevenLabs is temporarily unavailable. Please try again later.");
  }

  if (!response.ok) {
    await throwUpstreamError(response);
  }

  return response.arrayBuffer();
}
