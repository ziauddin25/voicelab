export const ELEVENLABS_API_BASE = "https://api.elevenlabs.io";
export const OUTPUT_FORMAT = "mp3_44100_128";
export const SPEED_MIN = 0.75;
export const SPEED_MAX = 1.2;

const BENGALI_SUPPORTED_MODELS = new Set([
  "eleven_v4",
  "eleven_v4_turbo",
  "eleven_v3",
  "eleven_v3_conversational",
]);

const SPEED_UNSUPPORTED_MODELS = new Set(["eleven_v4", "eleven_v4_turbo"]);

export function modelSupportsBengali(modelId: string): boolean {
  return BENGALI_SUPPORTED_MODELS.has(modelId);
}

export function modelSupportsSpeed(modelId: string): boolean {
  return !SPEED_UNSUPPORTED_MODELS.has(modelId);
}
