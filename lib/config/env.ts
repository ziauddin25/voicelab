export const MAX_TEXT_CHARS = 2500;

export const REQUIRED_ENV_VARS = [
  "APP_ACCESS_PASSWORD",
  "SESSION_SECRET",
] as const;

export const ENV_VARS = [
  ...REQUIRED_ENV_VARS,
  "ELEVENLABS_API_KEY",
  "ELEVENLABS_MODEL_ID",
  "SARVAM_API_KEY",
  "SARVAM_MODEL_ID",
] as const;

export type EnvVar = (typeof ENV_VARS)[number];

export class ConfigurationError extends Error {
  readonly variable: string;

  constructor(variable: string, detail?: string) {
    super(detail ?? `Missing required environment variable: ${variable}`);
    this.name = "ConfigurationError";
    this.variable = variable;
  }
}

export function getMissingEnvVars(extraVars: readonly EnvVar[] = []): string[] {
  const required = [...new Set([...REQUIRED_ENV_VARS, ...extraVars])];
  return required.filter((name) => !process.env[name]?.trim());
}

export function hasEnvVar(name: EnvVar): boolean {
  return Boolean(process.env[name]?.trim());
}

export function getEnvOrDefault(name: EnvVar, fallback: string): string {
  return process.env[name]?.trim() || fallback;
}

export function getEnvOrThrow(name: EnvVar): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new ConfigurationError(name);
  }
  if (name === "SESSION_SECRET" && Buffer.byteLength(value, "utf8") < 32) {
    throw new ConfigurationError("SESSION_SECRET", "SESSION_SECRET must be at least 32 bytes");
  }
  return value;
}

export function getModelId(): string {
  return process.env.ELEVENLABS_MODEL_ID?.trim() || "eleven_v4";
}

export function getConfigurationStatus(
  extraVars: readonly EnvVar[] = [],
):
  | { ok: true; missing: [] }
  | { ok: false; missing: string[]; message: string } {
  const missing = getMissingEnvVars(extraVars);
  if (missing.length === 0) {
    try {
      getEnvOrThrow("SESSION_SECRET");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Invalid configuration";
      return { ok: false, missing: ["SESSION_SECRET"], message };
    }
    return { ok: true, missing: [] };
  }
  return {
    ok: false,
    missing,
    message: `Server configuration incomplete. Set ${missing.join(", ")} in the deployment environment.`,
  };
}
