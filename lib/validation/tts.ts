import { z } from "zod";
import { MAX_TEXT_CHARS } from "@/lib/config/env";
import { SPEED_MAX, SPEED_MIN } from "@/lib/elevenlabs/config";
import { SARVAM_PACE_MAX, SARVAM_PACE_MIN } from "@/lib/sarvam/config";

const ABSOLUTE_SPEED_MIN = Math.min(SPEED_MIN, SARVAM_PACE_MIN);
const ABSOLUTE_SPEED_MAX = Math.max(SPEED_MAX, SARVAM_PACE_MAX);

export const ttsRequestSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Enter some text to generate speech.")
    .max(MAX_TEXT_CHARS, `Text must be ${MAX_TEXT_CHARS} characters or fewer.`),
  provider: z.enum(["elevenlabs", "sarvam", "custom", "sarvam-custom"]).default("elevenlabs"),
  voiceId: z.string().trim().min(1).max(128),
  language: z.enum(["bn", "en"]),
  speed: z.number().min(ABSOLUTE_SPEED_MIN).max(ABSOLUTE_SPEED_MAX).default(1),
});

export const loginRequestSchema = z.object({
  password: z.string().min(1).max(512),
});

export type TtsRequest = z.infer<typeof ttsRequestSchema>;
