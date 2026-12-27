"use client";

import type { Language } from "@/components/language-selector";

export type VoiceOption = {
  voiceId: string;
  label: string;
  languages: Language[];
  name?: string;
  category?: string;
  previewUrl?: string;
  gender?: "male" | "female";
  style?: string;
  useCase?: string;
  languageLabel?: string;
};

export function VoiceSelector({
  voices,
  value,
  onChange,
  loading,
}: {
  voices: VoiceOption[];
  value: string;
  onChange: (voiceId: string) => void;
  loading: boolean;
}) {
  const selected = voices.find((voice) => voice.voiceId === value);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="voice-select" className="text-sm font-medium">
        Voice
      </label>
      <select
        id="voice-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={loading || voices.length === 0}
        className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
      >
        {voices.length === 0 ? (
          <option value="">
            {loading ? "Loading voices…" : "No verified voices available"}
          </option>
        ) : (
          voices.map((voice) => (
            <option key={voice.voiceId} value={voice.voiceId}>
              {voice.label}
            </option>
          ))
        )}
      </select>
      {selected && (selected.name || selected.style || selected.useCase || selected.languageLabel || selected.gender) && (
        <p className="text-xs text-muted">
          {[
            selected.name,
            selected.style,
            selected.useCase,
            selected.languageLabel,
            selected.gender ? `${selected.gender === "male" ? "Male" : "Female"} (documented)` : undefined,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}
      {selected?.previewUrl && (
        <audio
          controls
          preload="none"
          src={selected.previewUrl}
          aria-label={`Preview for ${selected.label}`}
          className="mt-1 h-9 w-full max-w-xs"
        />
      )}
    </div>
  );
}
