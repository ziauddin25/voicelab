import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus, getEnvOrThrow } from "@/lib/config/env";
import { errorResponse, jsonResponse } from "@/lib/http/responses";
import { getClientIp, isRateLimited } from "@/lib/security/rate-limit";
import { SarvamError } from "@/lib/sarvam/client";
import {
  listSarvamManagedVoices,
  saveSarvamVoiceMetadata,
  type SarvamManagedVoice,
} from "@/lib/sarvam/custom-voices-store";
import {
  createSarvamVoice,
  getSarvamCloneFileMimeType,
  isSarvamCloneLanguage,
  SARVAM_CLONE_MAX_FILE_BYTES,
  SARVAM_CLONE_MAX_NAME_CHARS,
} from "@/lib/sarvam/voice-cloning";

export async function GET(): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }
  const config = getConfigurationStatus(["SARVAM_API_KEY"]);
  if (!config.ok) {
    return errorResponse(config.message, 500);
  }
  try {
    const voices = await listSarvamManagedVoices();
    return jsonResponse({ voices });
  } catch (error) {
    if (error instanceof SarvamError) {
      return errorResponse(error.message, 502);
    }
    return errorResponse("Unable to load Sarvam custom voices right now.", 500);
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!(await isAuthenticated())) {
    return errorResponse("Authentication required.", 401);
  }
  const config = getConfigurationStatus(["SARVAM_API_KEY"]);
  if (!config.ok) {
    return errorResponse(config.message, 500);
  }
  if (isRateLimited(`sarvam-clone-create:${getClientIp(request)}`, 10, 600_000)) {
    return errorResponse("Too many voice creation requests. Please wait a few minutes.", 429);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return errorResponse("Invalid multipart upload.", 400);
  }

  const consent = form.get("consent");
  if (consent !== "true") {
    return errorResponse(
      "Confirm that this is your own voice or that you have the speaker's explicit permission to clone it.",
      400,
    );
  }

  const nameValue = form.get("name");
  const name = typeof nameValue === "string" ? nameValue.trim() : "";
  if (name.length < 1 || name.length > SARVAM_CLONE_MAX_NAME_CHARS) {
    return errorResponse(
      `Voice name must be between 1 and ${SARVAM_CLONE_MAX_NAME_CHARS} characters.`,
      400,
    );
  }

  const language = form.get("language");
  if (!isSarvamCloneLanguage(language)) {
    return errorResponse("Reference language must be bn-IN or en-IN.", 400);
  }

  const file = form.get("file");
  if (!(file instanceof Blob) || typeof (file as File).name !== "string") {
    return errorResponse("Select a reference audio file to upload.", 400);
  }
  const fileName = (file as File).name;
  const mimeType = getSarvamCloneFileMimeType(fileName);
  if (!mimeType) {
    return errorResponse(
      "Unsupported file type. Upload WAV, MP3, M4A (AAC), FLAC, OPUS, OGG (Opus), AAC, MULAW or ALAW.",
      400,
    );
  }
  if (file.size === 0) {
    return errorResponse("The uploaded audio file is empty.", 400);
  }
  if (file.size > SARVAM_CLONE_MAX_FILE_BYTES) {
    return errorResponse("Reference audio must be 50 MB or smaller.", 400);
  }

  try {
    const apiKey = getEnvOrThrow("SARVAM_API_KEY");
    const created = await createSarvamVoice(apiKey, {
      file: { buffer: Buffer.from(await file.arrayBuffer()), fileName, mimeType },
      name,
      language,
    });
    const now = new Date().toISOString();
    await saveSarvamVoiceMetadata({
      voiceId: created.voiceId,
      displayName: name,
      fileName,
      referenceLanguage: language,
      referenceText: created.referenceText,
      backgroundNoiseRemoved: created.backgroundNoiseRemoved,
      consentConfirmedAt: now,
      createdAt: now,
    });
    const voice: SarvamManagedVoice = {
      voiceId: created.voiceId,
      label: name,
      languages: ["bn", "en"],
      name,
      language,
      status: created.status,
      source: "cloned",
      createdAt: now,
      hasPreview: false,
      createdLocally: true,
      fileName,
      referenceLanguage: language,
    };
    return jsonResponse({ voice }, 201);
  } catch (error) {
    if (error instanceof SarvamError) {
      const status =
        error.status === 400 ||
        error.status === 402 ||
        error.status === 403 ||
        error.status === 422 ||
        error.status === 429
          ? error.status
          : 502;
      return errorResponse(error.message, status);
    }
    return errorResponse("Unable to create the Sarvam custom voice right now.", 500);
  }
}
