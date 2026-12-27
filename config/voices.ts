export type VoiceLanguage = "bn" | "en";

export type VerifiedVoice = {
  voiceId: string;
  label: string;
  languages: VoiceLanguage[];
};

export const VERIFIED_VOICES: VerifiedVoice[] = [];
