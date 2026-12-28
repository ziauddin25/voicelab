import type { Language } from "@/components/language-selector";
import type { TtsProvider } from "@/lib/tts/types";

export type StudioVoice = {
  voiceId: string;
  label: string;
  languages: Language[];
  previewUrl?: string;
  name?: string;
  category?: string;
  gender?: "male" | "female";
  style?: string;
  useCase?: string;
  languageLabel?: string;
  provider?: TtsProvider;
  voiceType?: "Preset" | "Custom";
  hasPreview?: boolean;
  createdLocally?: boolean;
  fileName?: string;
  language?: string;
};

export type DiscoveredVoice = {
  voiceId: string;
  name: string;
  category?: string;
  labels?: Record<string, string>;
  previewUrl?: string;
  verifiedLanguages?: { language: string; modelId: string }[];
  planHint?: string;
};

export type ProviderVoicesResponse = {
  voices: StudioVoice[];
  discovered: DiscoveredVoice[];
  notice: string;
};

export function voiceTypeForProvider(provider: TtsProvider): "Preset" | "Custom" {
  return provider === "custom" || provider === "sarvam-custom" ? "Custom" : "Preset";
}
