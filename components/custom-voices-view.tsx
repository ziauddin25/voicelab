"use client";

import { PlayIcon } from "@/components/icons";
import { SarvamCustomVoiceManager, type ManagedSarvamVoice } from "@/components/sarvam-custom-voice-manager";
import type { StudioVoice } from "@/components/studio-types";
import type { Language } from "@/components/language-selector";
import type { TtsProviderOption } from "@/lib/tts/types";

export function CustomVoicesView({
  providers,
  sarvamCustomVoices,
  selectedVoiceId,
  language,
  loading,
  onSelect,
  onRefresh,
  elevenlabsCustomVoices,
  onPreviewVoice,
  onSelectVoice,
}: {
  providers: TtsProviderOption[];
  sarvamCustomVoices: ManagedSarvamVoice[];
  selectedVoiceId: string;
  language: Language;
  loading: boolean;
  onSelect: (voiceId: string) => void;
  onRefresh: () => Promise<void>;
  elevenlabsCustomVoices: StudioVoice[];
  onPreviewVoice: (voice: StudioVoice) => void;
  onSelectVoice: (voice: StudioVoice) => void;
}) {
  const sarvamConfigured = providers.find((item) => item.id === "sarvam-custom")?.configured ?? false;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Custom Voices
        </h1>
        <p className="mt-1 text-sm text-muted">
          Create, preview and manage your cloned voices.
        </p>
      </div>

      {!sarvamConfigured && (
        <p className="rounded-lg border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          Set <code className="font-mono text-accent">SARVAM_API_KEY</code> on the server to create
          and use native Sarvam Custom Voices.
        </p>
      )}

      <section className="rounded-xl border border-line bg-surface p-4 sm:p-5">
        <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-muted">
          Sarvam Custom Voice
        </h2>
        <SarvamCustomVoiceManager
          voices={sarvamCustomVoices}
          selectedVoiceId={selectedVoiceId}
          language={language}
          loading={loading}
          onSelect={onSelect}
          onRefresh={onRefresh}
        />
      </section>

      <section className="rounded-xl border border-line bg-surface p-4 sm:p-5">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted">
          ElevenLabs Custom Voice
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Put audio files in <code className="font-mono text-accent">public/voice/</code> to make
          them available as cloned voices.
        </p>
        {elevenlabsCustomVoices.length === 0 ? (
          <p className="mt-4 rounded-lg border border-dashed border-line p-5 text-center text-xs text-muted">
            No local custom audio samples found.
          </p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {elevenlabsCustomVoices.map((voice) => (
              <li
                key={voice.voiceId}
                className="flex flex-col justify-between gap-3 rounded-lg border border-line bg-surface-elevated p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{voice.label}</p>
                  <p className="mt-1 break-all font-mono text-[11px] text-muted">{voice.voiceId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectVoice(voice)}
                    className="flex-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-on-accent transition hover:bg-accent-secondary"
                  >
                    Use in Studio
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewVoice(voice)}
                    aria-label={`Preview ${voice.label}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-accent hover:text-accent"
                  >
                    <PlayIcon className="h-3.5 w-3.5" />
                    Preview
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
