import { VERIFIED_VOICES } from "@/config/voices";
import { SARVAM_VOICES } from "@/config/sarvam-voices";
import { listCustomVoices } from "@/lib/custom-voices";
import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus, getEnvOrThrow } from "@/lib/config/env";
import { listAvailableVoices, UpstreamError } from "@/lib/elevenlabs/client";
import { isSarvamModelSupported } from "@/lib/sarvam/config";
import { SarvamError } from "@/lib/sarvam/client";
import { listSarvamManagedVoices } from "@/lib/sarvam/custom-voices-store";
import { errorResponse, jsonResponse } from "@/lib/http/responses";
import { getProviderEnvVars, getProviderOption, isTtsProvider } from "@/lib/tts/provider-config";

export async function GET(request: Request): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }

  const providerParam = new URL(request.url).searchParams.get("provider") ?? "elevenlabs";
  if (!isTtsProvider(providerParam)) {
    return errorResponse("Invalid voice provider.", 400);
  }

  const providerOption = getProviderOption(providerParam);

  if (providerParam === "custom") {
    return jsonResponse({
      provider: providerParam,
      voices: listCustomVoices(providerOption.supportsBengali),
      discovered: [],
      modelId: providerOption.modelId,
      supportsBengali: providerOption.supportsBengali,
      supportsSpeed: providerOption.supportsSpeed,
      speedMin: providerOption.speedMin,
      speedMax: providerOption.speedMax,
      notice:
        "Custom voices are audio files in public/voice. First generation clones the sample through ElevenLabs voice cloning; later generations reuse the cloned voice. Requires ELEVENLABS_API_KEY.",
    });
  }

  const config = getConfigurationStatus(getProviderEnvVars(providerParam));
  if (!config.ok) {
    return errorResponse(config.message, 500);
  }

  if (providerParam === "sarvam-custom") {
    try {
      const voices = await listSarvamManagedVoices(getEnvOrThrow("SARVAM_API_KEY"));
      return jsonResponse({
        provider: providerParam,
        voices,
        discovered: [],
        modelId: providerOption.modelId,
        supportsBengali: providerOption.supportsBengali,
        supportsSpeed: providerOption.supportsSpeed,
        speedMin: providerOption.speedMin,
        speedMax: providerOption.speedMax,
        notice:
          "Saved Sarvam cloned voices are fetched from GET /voices and support cross-lingual Bengali (bn-IN) and English (en-IN). Create and manage them in Custom Voice Manager.",
      });
    } catch (error) {
      if (error instanceof SarvamError) {
        const status = error.status === 402 ? 402 : error.status === 429 ? 429 : 502;
        return errorResponse(error.message, status);
      }
      return errorResponse("Unable to load Sarvam custom voices right now.", 500);
    }
  }

  if (providerParam === "sarvam") {
    if (!isSarvamModelSupported(providerOption.modelId)) {
      return errorResponse(
        "SARVAM_MODEL_ID must be bulbul:v4-flash for the configured Sarvam voice catalog.",
        500,
      );
    }

    return jsonResponse({
      provider: providerParam,
      voices: SARVAM_VOICES.map((entry) => ({
        voiceId: entry.voiceId,
        label: entry.label,
        languages: entry.languages,
        name: entry.name,
        category: entry.languageLabel,
        gender: entry.gender,
        style: entry.style,
        useCase: entry.useCase,
        languageLabel: entry.languageLabel,
        previewUrl: entry.previewUrl,
      })),
      discovered: [],
      modelId: providerOption.modelId,
      supportsBengali: providerOption.supportsBengali,
      supportsSpeed: providerOption.supportsSpeed,
      speedMin: providerOption.speedMin,
      speedMax: providerOption.speedMax,
      notice:
        "Sarvam voices are the full Bulbul v4 Flash catalog verified for bn-IN. All personas are available for Bangla; the original English personas remain available for English. Speed uses Sarvam pace control.",
    });
  }

  try {
    const available = await listAvailableVoices(getEnvOrThrow("ELEVENLABS_API_KEY"));
    const byId = new Map(available.map((voice) => [voice.voiceId, voice]));
    const modelId = providerOption.modelId;

    const voices = VERIFIED_VOICES.map((entry) => {
      const live = byId.get(entry.voiceId);
      return {
        voiceId: entry.voiceId,
        label: entry.label,
        languages: entry.languages,
        name: live?.name,
        category: live?.category,
        previewUrl: live?.previewUrl,
      };
    });

    const discovered =
      VERIFIED_VOICES.length === 0
        ? available.map((voice) => ({
            voiceId: voice.voiceId,
            name: voice.name,
            category: voice.category,
            labels: voice.labels,
            previewUrl: voice.previewUrl,
            verifiedLanguages: voice.verifiedLanguages,
            planHint:
              voice.category === "premade"
                ? "Premade voice: eligible for Free-plan API use when credits remain."
                : "Voice Library voice: not available through the API on the Free plan.",
          }))
        : [];

    return jsonResponse({
      provider: providerParam,
      voices,
      discovered,
      modelId,
      supportsBengali: providerOption.supportsBengali,
      supportsSpeed: providerOption.supportsSpeed,
      speedMin: providerOption.speedMin,
      speedMax: providerOption.speedMax,
      notice:
        "Voice Library voices (all Bangla candidates) are blocked by ElevenLabs on the Free plan; premade English voices need remaining monthly credits. Add only voices that returned audio to config/voices.ts.",
    });
  } catch (error) {
    if (error instanceof UpstreamError) {
      const status = error.status === 429 ? 429 : 502;
      return errorResponse(error.message, status);
    }
    return errorResponse("Unable to load voices right now.", 500);
  }
}
