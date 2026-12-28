import { VERIFIED_VOICES } from "@/config/voices";
import { SARVAM_VOICES } from "@/config/sarvam-voices";
import { getOrCreateClonedVoiceId, resolveCustomVoiceFile } from "@/lib/custom-voices";
import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus, getEnvOrThrow } from "@/lib/config/env";
import { synthesizeSpeech, UpstreamError } from "@/lib/elevenlabs/client";
import { isSarvamModelSupported, sarvamLanguageCode } from "@/lib/sarvam/config";
import { SarvamError, synthesizeSarvamSpeech } from "@/lib/sarvam/client";
import {
  listSarvamVoices,
  SARVAM_CLONE_MAX_TEXT_CHARS,
  synthesizeSarvamClonedSpeech,
} from "@/lib/sarvam/voice-cloning";
import { errorResponse, NO_STORE_HEADERS } from "@/lib/http/responses";
import { getClientIp, isRateLimited } from "@/lib/security/rate-limit";
import { getProviderEnvVars, getProviderOption } from "@/lib/tts/provider-config";
import { ttsRequestSchema } from "@/lib/validation/tts";

function audioResponse(audio: ArrayBuffer): Response {
  const filename = `my-voice-lab-${new Date().toISOString().slice(0, 10)}.mp3`;
  return new Response(audio, {
    status: 200,
    headers: {
      ...NO_STORE_HEADERS,
      "Content-Type": "audio/mpeg",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }

  const config = getConfigurationStatus();
  if (!config.ok) {
    return errorResponse(config.message, 500);
  }

  if (isRateLimited(`tts:${getClientIp(request)}`, 20, 60_000)) {
    return errorResponse("Too many generation requests. Please wait a moment.", 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse("Invalid JSON body.", 400);
  }

  const parsed = ttsRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message ?? "Invalid request.", 400);
  }

  const { text, provider, voiceId, language, speed } = parsed.data;
  const providerConfig = getConfigurationStatus(getProviderEnvVars(provider));
  if (!providerConfig.ok) {
    return errorResponse(providerConfig.message, 500);
  }

  const providerOption = getProviderOption(provider);
  if (provider === "sarvam" && !isSarvamModelSupported(providerOption.modelId)) {
    return errorResponse(
      "SARVAM_MODEL_ID must be bulbul:v4-flash for the configured Sarvam voice catalog.",
      500,
    );
  }

  if (speed < providerOption.speedMin || speed > providerOption.speedMax) {
    return errorResponse(
      `Speed must be between ${providerOption.speedMin} and ${providerOption.speedMax} for ${providerOption.label}.`,
      400,
    );
  }

  try {
    if (provider === "custom") {
      if (!resolveCustomVoiceFile(voiceId)) {
        return errorResponse("This custom voice file was not found in public/voice.", 400);
      }
      if (language === "bn" && !providerOption.supportsBengali) {
        return errorResponse(
          `ELEVENLABS_MODEL_ID (${providerOption.modelId}) is not documented as supporting Bengali. Set it to a v4 model such as eleven_v4.`,
          400,
        );
      }

      const apiKey = getEnvOrThrow("ELEVENLABS_API_KEY");
      const clonedVoiceId = await getOrCreateClonedVoiceId(voiceId, apiKey);
      const audio = await synthesizeSpeech({
        apiKey,
        modelId: providerOption.modelId,
        voiceId: clonedVoiceId,
        text,
        language,
        speed,
        supportsSpeed: providerOption.supportsSpeed,
      });
      return audioResponse(audio);
    }

    if (provider === "sarvam-custom") {
      if (text.length > SARVAM_CLONE_MAX_TEXT_CHARS) {
        return errorResponse(
          `Sarvam voice cloning accepts at most ${SARVAM_CLONE_MAX_TEXT_CHARS} characters per request.`,
          400,
        );
      }

      const apiKey = getEnvOrThrow("SARVAM_API_KEY");
      const savedVoices = await listSarvamVoices(apiKey);
      if (!savedVoices.some((voice) => voice.voiceId === voiceId)) {
        return errorResponse("This Sarvam Custom Voice was not found in your Sarvam workspace.", 400);
      }

      const audio = await synthesizeSarvamClonedSpeech(apiKey, {
        voiceId,
        text,
        languageCode: sarvamLanguageCode(language),
        pace: speed,
      });
      return audioResponse(audio);
    }

    if (provider === "sarvam") {
      const allowedVoice = SARVAM_VOICES.find((entry) => entry.voiceId === voiceId);
      if (!allowedVoice) {
        return errorResponse("This Sarvam speaker is not in the verified allowlist.", 400);
      }
      if (!allowedVoice.languages.includes(language)) {
        return errorResponse(
          "This Sarvam voice has not been verified for the selected language.",
          400,
        );
      }

      const audio = await synthesizeSarvamSpeech({
        apiKey: getEnvOrThrow("SARVAM_API_KEY"),
        modelId: providerOption.modelId,
        speaker: voiceId,
        text,
        languageCode: sarvamLanguageCode(language),
        pace: speed,
      });
      return audioResponse(audio);
    }

    const allowedVoice = VERIFIED_VOICES.find((entry) => entry.voiceId === voiceId);
    if (!allowedVoice) {
      return errorResponse("This voice is not in the verified allowlist.", 400);
    }
    if (!allowedVoice.languages.includes(language)) {
      return errorResponse("This voice has not been verified for the selected language.", 400);
    }
    if (language === "bn" && !providerOption.supportsBengali) {
      return errorResponse(
        `ELEVENLABS_MODEL_ID (${providerOption.modelId}) is not documented as supporting Bengali. Set it to a v4 model such as eleven_v4.`,
        400,
      );
    }

    const audio = await synthesizeSpeech({
      apiKey: getEnvOrThrow("ELEVENLABS_API_KEY"),
      modelId: providerOption.modelId,
      voiceId,
      text,
      language,
      speed,
      supportsSpeed: providerOption.supportsSpeed,
    });
    return audioResponse(audio);
  } catch (error) {
    if (error instanceof UpstreamError) {
      const status =
        error.code === "quota_exceeded" || error.status === 402
          ? 402
          : error.status === 429
            ? 429
            : 502;
      return errorResponse(error.message, status);
    }
    if (error instanceof SarvamError) {
      const status =
        error.status === 402
          ? 402
          : error.status === 429
            ? 429
            : error.status === 400 || error.status === 422
              ? 400
              : 502;
      return errorResponse(error.message, status);
    }
    return errorResponse("Unable to generate speech right now.", 500);
  }
}
