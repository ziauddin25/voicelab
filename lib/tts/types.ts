export type TtsProvider = "elevenlabs" | "sarvam" | "custom" | "sarvam-custom";

export type TtsProviderOption = {
  id: TtsProvider;
  label: string;
  modelId: string;
  supportsBengali: boolean;
  supportsSpeed: boolean;
  speedMin: number;
  speedMax: number;
  configured: boolean;
  maxTextChars?: number;
  creditNotice: string;
};

export type TtsProviderOptions = {
  defaultProvider: TtsProvider;
  providers: TtsProviderOption[];
};
