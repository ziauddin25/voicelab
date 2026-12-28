import { z } from "zod";
import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus, getEnvOrThrow } from "@/lib/config/env";
import { errorResponse, jsonResponse } from "@/lib/http/responses";
import { getClientIp, isRateLimited } from "@/lib/security/rate-limit";
import { SarvamError } from "@/lib/sarvam/client";
import {
  deleteSarvamVoiceMetadata,
  updateSarvamVoiceDisplayName,
} from "@/lib/sarvam/custom-voices-store";
import { deleteSarvamVoice, isSarvamVoiceId, SARVAM_CLONE_MAX_NAME_CHARS } from "@/lib/sarvam/voice-cloning";

const renameSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, "Enter a display name.")
    .max(SARVAM_CLONE_MAX_NAME_CHARS, `Display name must be ${SARVAM_CLONE_MAX_NAME_CHARS} characters or fewer.`),
});

type RouteParams = { params: Promise<{ voiceId: string }> };

export async function PATCH(request: Request, { params }: RouteParams): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }
  const { voiceId } = await params;
  if (!isSarvamVoiceId(voiceId)) {
    return errorResponse("Invalid Sarvam Custom Voice ID.", 400);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse("Invalid JSON body.", 400);
  }
  const parsed = renameSchema.safeParse(payload);
  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message ?? "Invalid request.", 400);
  }

  const updated = await updateSarvamVoiceDisplayName(voiceId, parsed.data.displayName);
  if (!updated) {
    return errorResponse(
      "Sarvam does not expose a rename endpoint, and this voice has no local entry to rename.",
      400,
    );
  }
  return jsonResponse({ voiceId, label: updated.displayName });
}

export async function DELETE(request: Request, { params }: RouteParams): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }
  const config = getConfigurationStatus(["SARVAM_API_KEY"]);
  if (!config.ok) {
    return errorResponse(config.message, 500);
  }
  if (isRateLimited(`sarvam-clone-delete:${getClientIp(request)}`, 30, 60_000)) {
    return errorResponse("Too many delete requests. Please wait a moment.", 429);
  }
  const { voiceId } = await params;
  if (!isSarvamVoiceId(voiceId)) {
    return errorResponse("Invalid Sarvam Custom Voice ID.", 400);
  }

  try {
    await deleteSarvamVoice(getEnvOrThrow("SARVAM_API_KEY"), voiceId);
    await deleteSarvamVoiceMetadata(voiceId);
    return jsonResponse({ ok: true });
  } catch (error) {
    if (error instanceof SarvamError) {
      const status =
        error.status === 402 || error.status === 403 || error.status === 404 || error.status === 429
          ? error.status
          : 502;
      return errorResponse(error.message, status);
    }
    return errorResponse("Unable to delete the Sarvam custom voice right now.", 500);
  }
}
