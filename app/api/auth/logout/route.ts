import { clearSessionCookie } from "@/lib/auth/session";
import { jsonResponse } from "@/lib/http/responses";

export async function POST(): Promise<Response> {
  await clearSessionCookie();
  return jsonResponse({ ok: true });
}
