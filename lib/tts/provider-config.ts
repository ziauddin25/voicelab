import { getEnvOrDefault, getModelId, hasEnvVar, type EnvVar } from "@/lib/config/env";
import {
  modelSupportsBengali,
  modelSupportsSpeed,
  SPEED_MAX,
  SPEED_MIN,
} from "@/lib/elevenlabs/config";
import {
  isSarvamModelSupported,
  SARVAM_MODEL_ID,
  SARVAM_PACE_MAX,
  SARVAM_PACE_MIN,
} from "@/lib/sarvam/config";
import type { TtsProvider, TtsProviderOption, TtsProviderOptions } from "@/lib/tts/types";

export function isTtsProvider(value: unknown): value is TtsProvider {
  return value === "elevenlabs" || value === "sarvam" || value === "custom";
}

function getSarvamModelId(): string {
  return getEnvOrDefault("SARVAM_MODEL_ID", SARVAM_MODEL_ID);
}

export function getProviderOption(provider: TtsProvider): TtsProviderOption {
  if (provider === "sarvam") {
    const modelId = getSarvamModelId();
    const supported = isSarvamModelSupported(modelId);
    return {
      id: "sarvam",
      label: "Sarvam AI",
      modelId,
      supportsBengali: supported,
      supportsSpeed: supported,
      speedMin: SARVAM_PACE_MIN,
      speedMax: SARVAM_PACE_MAX,
      configured: hasEnvVar("SARVAM_API_KEY") && supported,
      creditNotice:
        "Generation uses your Sarvam AI account quota. Personal, non-commercial use; review Sarvam AI's terms for your plan. Scripts and audio are not stored.",
    };
  }

  if (provider === "custom") {
    const modelId = getModelId();
    return {
      id: "custom",
      label: "Custom voice",
      modelId,
      supportsBengali: modelSupportsBengali(modelId),
      supportsSpeed: modelSupportsSpeed(modelId),
      speedMin: SPEED_MIN,
      speedMax: SPEED_MAX,
      configured: hasEnvVar("ELEVENLABS_API_KEY"),
      creditNotice:
        "Custom voices are local audio files in public/voice. First use clones the sample through ElevenLabs voice cloning; generation then uses your ElevenLabs monthly credits. Scripts and audio are not stored.",
    };
  }

  const modelId = getModelId();
  return {
    id: "elevenlabs",
    label: "ElevenLabs",
    modelId,
    supportsBengali: modelSupportsBengali(modelId),
    supportsSpeed: modelSupportsSpeed(modelId),
    speedMin: SPEED_MIN,
    speedMax: SPEED_MAX,
    configured: hasEnvVar("ELEVENLABS_API_KEY"),
    creditNotice:
      "Generation uses your ElevenLabs monthly credits (Free: 10,000 characters on v4, 20,000 on Turbo-class models). Personal, non-commercial use; ElevenLabs attribution may be required by your plan. Scripts and audio are not stored.",
  };
}

export function getTtsProviderOptions(): TtsProviderOptions {
  const providers = [
    getProviderOption("elevenlabs"),
    getProviderOption("sarvam"),
    getProviderOption("custom"),
  ];
  const elevenLabs = providers[0];
  const sarvam = providers[1];
  const defaultProvider =
    !elevenLabs.configured && sarvam.configured ? "sarvam" : "elevenlabs";
  return { defaultProvider, providers };
}

export function getProviderEnvVars(provider: TtsProvider): EnvVar[] {
  return provider === "sarvam" ? ["SARVAM_API_KEY"] : ["ELEVENLABS_API_KEY"];
}

export function getProviderApiKeyEnvVar(provider: TtsProvider): EnvVar {
  return provider === "sarvam" ? "SARVAM_API_KEY" : "ELEVENLABS_API_KEY";
}
