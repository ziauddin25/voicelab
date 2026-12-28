import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus, getEnvOrThrow } from "@/lib/config/env";
import { errorResponse, NO_STORE_HEADERS } from "@/lib/http/responses";
import { SarvamError } from "@/lib/sarvam/client";
import { getSarvamVoiceDetail, isSarvamVoiceId } from "@/lib/sarvam/voice-cloning";

type RouteParams = { params: Promise<{ voiceId: string }> };

export async function GET(_request: Request, { params }: RouteParams): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }
  const config = getConfigurationStatus(["SARVAM_API_KEY"]);
  if (!config.ok) {
    return errorResponse(config.message, 500);
  }
  const { voiceId } = await params;
  if (!isSarvamVoiceId(voiceId)) {
    return errorResponse("Invalid Sarvam Custom Voice ID.", 400);
  }

  try {
    const detail = await getSarvamVoiceDetail(getEnvOrThrow("SARVAM_API_KEY"), voiceId);
    const audioUrl = detail.previewAudioUrl ?? detail.referenceAudioUrl;
    if (!audioUrl || !audioUrl.startsWith("https://")) {
      return errorResponse("No preview audio is available for this voice.", 404);
    }
    const audioResponse = await fetch(audioUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
    if (!audioResponse.ok) {
      return errorResponse("Unable to load the voice preview right now.", 502);
    }
    const contentType = audioResponse.headers.get("content-type") ?? "";
    return new Response(audioResponse.body, {
      status: 200,
      headers: {
        ...NO_STORE_HEADERS,
        "Content-Type": contentType.startsWith("audio/") ? contentType : "audio/wav",
      },
    });
  } catch (error) {
    if (error instanceof SarvamError) {
      return errorResponse(error.message, error.status === 404 ? 404 : 502);
    }
    return errorResponse("Unable to load the voice preview right now.", 502);
  }
}
