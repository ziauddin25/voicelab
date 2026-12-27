import { verifyPassword } from "@/lib/auth/password";
import { setSessionCookie } from "@/lib/auth/session";
import { getConfigurationStatus, getEnvOrThrow } from "@/lib/config/env";
import { errorResponse, jsonResponse } from "@/lib/http/responses";
import { getClientIp, isRateLimited } from "@/lib/security/rate-limit";
import { loginRequestSchema } from "@/lib/validation/tts";

export async function POST(request: Request): Promise<Response> {
  const config = getConfigurationStatus();
  if (!config.ok) {
    console.error(`[my-voice-lab] ${config.message}`);
    return errorResponse(config.message, 500);
  }

  if (isRateLimited(`login:${getClientIp(request)}`, 8, 10 * 60_000)) {
    return errorResponse("Too many login attempts. Please wait a few minutes.", 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse("Invalid JSON body.", 400);
  }

  const parsed = loginRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return errorResponse("Enter the access password.", 400);
  }

  if (!verifyPassword(parsed.data.password, getEnvOrThrow("APP_ACCESS_PASSWORD"))) {
    return errorResponse("Incorrect password.", 401);
  }

  await setSessionCookie();
  return jsonResponse({ ok: true });
}
