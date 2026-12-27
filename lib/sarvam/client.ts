import { SARVAM_API_BASE, SARVAM_OUTPUT_CODEC } from "@/lib/sarvam/config";

export type SarvamSynthesisRequest = {
  apiKey: string;
  modelId: string;
  speaker: string;
  text: string;
  languageCode: "bn-IN" | "en-IN";
  pace: number;
};

export class SarvamError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = "SarvamError";
    this.status = status;
    this.code = code;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function readErrorDetails(body: unknown): { code?: string; message?: string } {
  if (!isRecord(body)) return {};
  const error = isRecord(body.error) ? body.error : body;
  return {
    code: readString(error.code) ?? readString(error.type),
    message: readString(error.message) ?? readString(error.detail),
  };
}

export function describeSarvamError(
  status: number,
  code?: string,
  upstreamMessage?: string,
): string {
  const detail = (upstreamMessage ?? "").toLowerCase();
  if (code === "invalid_api_key_error" || status === 401 || status === 403) {
    return "Sarvam rejected the API key. Check SARVAM_API_KEY and your Sarvam subscription.";
  }
  if (status === 402) {
    return "Sarvam account credits or quota are exhausted. Add credits or wait for the quota reset.";
  }
  if (status === 429) {
    return "Too many requests to Sarvam. Please wait a moment and try again.";
  }
  if (status === 400) {
    if (detail.includes("speaker")) {
      return "Sarvam rejected the speaker. Choose a valid Bulbul V4 speaker from the voice list.";
    }
    if (detail.includes("language")) {
      return "Sarvam rejected the language code. Use bn-IN for Bengali or en-IN for English.";
    }
    if (detail.includes("pace")) {
      return "Sarvam rejected the pace value. Use a pace between 0.5 and 2.0.";
    }
    if (detail.includes("text")) {
      return "Sarvam rejected the text. Check the script and try again.";
    }
    return "Sarvam rejected the request settings. Check the model, speaker, language, and pace.";
  }
  if (status === 404) {
    return "Sarvam model or endpoint was not found. Check SARVAM_MODEL_ID.";
  }
  if (status >= 500) {
    return "Sarvam is temporarily unavailable. Please try again later.";
  }
  return "Sarvam could not complete this request.";
}

async function throwSarvamError(response: Response): Promise<never> {
  let details: { code?: string; message?: string } = {};
  try {
    details = readErrorDetails(await response.json());
  } catch {
    details = {};
  }
  throw new SarvamError(
    response.status,
    describeSarvamError(response.status, details.code, details.message),
    details.code,
  );
}

export async function synthesizeSarvamSpeech(
  request: SarvamSynthesisRequest,
): Promise<ArrayBuffer> {
  let response: Response;
  try {
    response = await fetch(`${SARVAM_API_BASE}/text-to-speech`, {
      method: "POST",
      headers: {
        "api-subscription-key": request.apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        text: request.text,
        model: request.modelId,
        language_code: request.languageCode,
        speaker: request.speaker,
        pace: request.pace,
        output_audio_codec: SARVAM_OUTPUT_CODEC,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(90_000),
    });
  } catch {
    throw new SarvamError(503, "Sarvam is temporarily unavailable. Please try again later.");
  }

  if (!response.ok) {
    await throwSarvamError(response);
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new SarvamError(502, "Sarvam returned an unreadable audio response.");
  }

  if (!isRecord(body) || !Array.isArray(body.audios)) {
    throw new SarvamError(502, "Sarvam returned an unexpected audio response.");
  }

  const encoded = body.audios.find(
    (item): item is string => typeof item === "string" && item.length > 0,
  );
  if (!encoded) {
    throw new SarvamError(502, "Sarvam returned an empty audio response.");
  }

  const audio = Buffer.from(encoded, "base64");
  if (audio.length === 0) {
    throw new SarvamError(502, "Sarvam returned empty audio.");
  }

  return audio.buffer.slice(audio.byteOffset, audio.byteOffset + audio.byteLength) as ArrayBuffer;
}
