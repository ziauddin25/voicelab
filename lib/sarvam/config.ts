export const SARVAM_API_BASE = "https://api.sarvam.ai";
export const SARVAM_MODEL_ID = "bulbul:v4-flash";
export const SARVAM_OUTPUT_CODEC = "mp3";
export const SARVAM_PACE_MIN = 0.5;
export const SARVAM_PACE_MAX = 2.0;

export function isSarvamModelSupported(modelId: string): boolean {
  return modelId === SARVAM_MODEL_ID;
}

export function sarvamLanguageCode(language: "bn" | "en"): "bn-IN" | "en-IN" {
  return language === "bn" ? "bn-IN" : "en-IN";
}
