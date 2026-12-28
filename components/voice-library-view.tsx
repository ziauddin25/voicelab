"use client";

import type { ReactNode } from "react";
import { CheckIcon, PlayIcon } from "@/components/icons";
import type { Language } from "@/components/language-selector";
import type { DiscoveredVoice, StudioVoice } from "@/components/studio-types";
import type { TtsProvider, TtsProviderOption } from "@/lib/tts/types";

export function VoiceLibraryView({
  providers,
  activeProvider,
  onSelectProvider,
  voicesByProvider,
  discovered,
  notice,
  loading,
  language,
  selectedVoiceId,
  copiedId,
  onSelectVoice,
  onPreviewVoice,
  onCopyDiscoveredVoice,
  onRemoveDiscoveredVoice,
  renderCustomManager,
}: {
  providers: TtsProviderOption[];
  activeProvider: TtsProvider;
  onSelectProvider: (provider: TtsProvider) => void;
  voicesByProvider: Record<TtsProvider, StudioVoice[]>;
  discovered: DiscoveredVoice[];
  notice: string | null;
  loading: boolean;
  language: Language;
  selectedVoiceId: string;
  copiedId: string | null;
  onSelectVoice: (provider: TtsProvider, voice: StudioVoice) => void;
  onPreviewVoice: (voice: StudioVoice, provider: TtsProvider) => void;
  onCopyDiscoveredVoice: (voiceId: string) => void;
  onRemoveDiscoveredVoice: (voiceId: string) => void;
  renderCustomManager: () => ReactNode;
}) {
  const activeOption = providers.find((item) => item.id === activeProvider) ?? providers[0];
  const voices = voicesByProvider[activeProvider] ?? [];
  const supportsLanguage = (voice: StudioVoice) =>
    voice.languages.includes(language) ||
    activeProvider === "custom" ||
    activeProvider === "sarvam-custom";
  const visibleVoices = voices.filter(supportsLanguage);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Voice Library
        </h1>
        <p className="mt-1 text-sm text-muted">
          Browse presets and custom voices across your configured providers.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Voice providers">
        {providers.map((provider) => (
          <button
            key={provider.id}
            type="button"
            role="tab"
            aria-selected={activeProvider === provider.id}
            onClick={() => onSelectProvider(provider.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
              activeProvider === provider.id
                ? "border-accent bg-accent text-on-accent"
                : "border-line bg-surface text-muted hover:border-accent-secondary hover:text-foreground"
            }`}
          >
            {provider.label}
            {provider.id === "sarvam-custom" && voicesByProvider[provider.id].length > 0 && (
              <span className="rounded bg-on-accent/15 px-1.5 py-0.5 text-[10px]">
                {voicesByProvider[provider.id].length}
              </span>
            )}
          </button>
        ))}
      </div>

      {activeOption?.creditNotice && (
        <p className="rounded-lg border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          {activeOption.creditNotice}
        </p>
      )}

      {activeProvider === "sarvam-custom" && renderCustomManager()}

      {activeProvider === "custom" && voices.length === 0 && (
        <div className="rounded-xl border border-line bg-surface p-5 text-sm text-muted">
          Configure <code className="font-mono text-accent">ELEVENLABS_CUSTOM_VOICE_ID</code> in{" "}
          <code className="font-mono text-foreground">.env.local</code> to use a custom ElevenLabs
          voice.
        </div>
      )}

      {loading ? (
        <p className="text-sm text-muted">Loading voices…</p>
      ) : visibleVoices.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
          No {activeOption?.label} voices available for{" "}
          {language === "bn" ? "বাংলা" : "English"}.
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visibleVoices.map((voice) => {
            const selected = activeProvider === activeOption?.id && selectedVoiceId === voice.voiceId;
            return (
              <li
                key={voice.voiceId}
                className={`flex flex-col justify-between gap-4 rounded-xl border bg-surface p-4 transition ${
                  selected ? "border-accent" : "border-line hover:border-accent-secondary"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-foreground">{voice.label}</p>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium ${
                        voice.voiceType === "Custom"
                          ? "border-accent/40 bg-accent/10 text-accent"
                          : "border-line bg-surface-elevated text-muted"
                      }`}
                    >
                      {voice.voiceType ?? "Preset"}
                    </span>
                  </div>
                  <p className="mt-1 break-all font-mono text-[11px] text-muted">{voice.voiceId}</p>
                  {voice.useCase && (
                    <p className="mt-2 text-xs text-muted">{voice.useCase}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectVoice(activeProvider, voice)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                      selected
                        ? "bg-accent text-on-accent hover:bg-accent-secondary"
                        : "border border-line text-accent hover:border-accent"
                    }`}
                  >
                    {selected && <CheckIcon className="h-3.5 w-3.5" />}
                    {selected ? "Selected" : "Use in Studio"}
                  </button>
                  {(voice.previewUrl ||
                    activeProvider === "sarvam-custom" ||
                    activeProvider === "custom") && (
                    <button
                      type="button"
                      onClick={() => onPreviewVoice(voice, activeProvider)}
                      aria-label={`Preview ${voice.label}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-accent"
                    >
                      <PlayIcon className="h-3.5 w-3.5" />
                      Preview
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {discovered.length > 0 && voices.length === 0 && (
        <section className="rounded-xl border border-line bg-surface p-5">
          <h2 className="text-sm font-semibold text-foreground">Discovered ElevenLabs voices</h2>
          <p className="mt-1 text-xs text-muted">
            Copy a voice ID into <code className="font-mono text-accent">ELEVENLABS_CUSTOM_VOICE_ID</code>{" "}
            to use it as your custom voice.
          </p>
          {notice && <p className="mt-2 text-xs text-muted">{notice}</p>}
          <ul className="mt-4 flex flex-col gap-2">
            {discovered.map((voice) => (
              <li
                key={voice.voiceId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-background px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{voice.name}</p>
                  <p className="font-mono text-[11px] text-muted">{voice.voiceId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onCopyDiscoveredVoice(voice.voiceId)}
                    className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-accent transition hover:border-accent"
                  >
                    {copiedId === voice.voiceId ? "Copied" : "Copy ID"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveDiscoveredVoice(voice.voiceId)}
                    aria-label={`Hide ${voice.name}`}
                    className="rounded-lg border border-line px-2 py-1.5 text-xs text-muted transition hover:border-danger hover:text-danger"
                  >
                    Hide
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
