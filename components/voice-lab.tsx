"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AudioResult } from "@/components/audio-result";
import { LanguageSelector, type Language } from "@/components/language-selector";
import { ProviderSelector } from "@/components/provider-selector";
import { ScriptEditor } from "@/components/script-editor";
import { VoiceSelector, type VoiceOption } from "@/components/voice-selector";
import type { TtsProvider, TtsProviderOptions } from "@/lib/tts/types";

type DiscoveredVoice = {
  voiceId: string;
  name: string;
  category?: string;
  labels?: Record<string, string>;
  previewUrl?: string;
  verifiedLanguages?: { language: string; modelId: string }[];
  planHint?: string;
};

type VoicesResponse = {
  voices: VoiceOption[];
  discovered: DiscoveredVoice[];
  modelId: string;
  supportsBengali: boolean;
  supportsSpeed: boolean;
  notice: string;
  error?: string;
};

type VoiceLabProps = {
  maxTextChars: number;
  providers: TtsProviderOptions;
};

export function VoiceLab({ maxTextChars, providers }: VoiceLabProps) {
  const [provider, setProvider] = useState<TtsProvider>(providers.defaultProvider);
  const activeProvider =
    providers.providers.find((entry) => entry.id === provider) ?? providers.providers[0];
  const [language, setLanguage] = useState<Language>(
    activeProvider.supportsBengali ? "bn" : "en",
  );
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredVoice[]>([]);
  const [voicesLoading, setVoicesLoading] = useState(true);
  const [voicesError, setVoicesError] = useState<string | null>(null);
  const [voicesNotice, setVoicesNotice] = useState<string | null>(null);
  const [voiceId, setVoiceId] = useState("");
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all");
  const [useCaseFilter, setUseCaseFilter] = useState("all");
  const [voiceQuery, setVoiceQuery] = useState("");
  const [text, setText] = useState("");
  const [speed, setSpeed] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioFilename, setAudioFilename] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const router = useRouter();
  const inFlight = useRef(false);
  const audioUrlRef = useRef<string | null>(null);
  const languageRef = useRef(language);
  const providerRef = useRef(provider);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    providerRef.current = provider;
  }, [provider]);

  const revokeAudio = useCallback(() => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setAudioUrl(null);
  }, []);

  useEffect(() => {
    let active = true;
    async function loadVoices() {
      setVoices([]);
      setDiscovered([]);
      setVoicesNotice(null);
      setVoicesError(null);
      setVoiceId("");
      setVoicesLoading(true);
      try {
        const response = await fetch(`/api/voices?provider=${encodeURIComponent(provider)}`, {
          cache: "no-store",
        });
        const body = (await response.json().catch(() => ({}))) as VoicesResponse & {
          error?: string;
        };
        if (!active) return;
        if (!response.ok) {
          setVoicesError(body.error ?? "Unable to load voices.");
          return;
        }
        setVoices(body.voices ?? []);
        setDiscovered(body.discovered ?? []);
        setVoicesNotice(body.notice ?? null);
        const first = (body.voices ?? []).find((voice) =>
          voice.languages.includes(languageRef.current),
        );
        setVoiceId(first?.voiceId ?? "");
      } catch {
        if (active) setVoicesError("Unable to reach the server.");
      } finally {
        if (active) setVoicesLoading(false);
      }
    }
    void loadVoices();
    return () => {
      active = false;
    };
  }, [provider]);

  useEffect(() => {
    return () => {
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    };
  }, []);

  const languageVoices = useMemo(
    () => voices.filter((voice) => voice.languages.includes(language)),
    [voices, language],
  );
  const useCaseOptions = useMemo(
    () =>
      provider === "sarvam"
        ? Array.from(
            new Set(
              languageVoices
                .map((voice) => voice.useCase)
                .filter((useCase): useCase is string => Boolean(useCase)),
            ),
          ).sort()
        : [],
    [provider, languageVoices],
  );
  const showGenderFilter = provider === "sarvam" && languageVoices.some((voice) => voice.gender);
  const visibleVoices = useMemo(() => {
    if (provider !== "sarvam") return languageVoices;
    const query = voiceQuery.trim().toLowerCase();
    return languageVoices.filter((voice) => {
      if (genderFilter !== "all" && voice.gender !== genderFilter) return false;
      if (useCaseFilter !== "all" && voice.useCase !== useCaseFilter) return false;
      if (!query) return true;
      return [voice.label, voice.name, voice.voiceId, voice.style, voice.useCase, voice.languageLabel]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(query));
    });
  }, [provider, languageVoices, genderFilter, useCaseFilter, voiceQuery]);

  const selectedVoiceId = visibleVoices.some((voice) => voice.voiceId === voiceId)
    ? voiceId
    : (visibleVoices[0]?.voiceId ?? "");

  const hasText = text.trim().length > 0;
  const withinLimit = text.length <= maxTextChars;
  const canGenerate =
    hasText && withinLimit && Boolean(selectedVoiceId) && !generating && !voicesLoading;

  function handleProviderChange(nextProvider: TtsProvider) {
    if (nextProvider === provider) return;
    revokeAudio();
    setError(null);
    setSpeed(1);
    setVoices([]);
    setDiscovered([]);
    setVoicesNotice(null);
    setVoicesError(null);
    setVoiceId("");
    setGenderFilter("all");
    setUseCaseFilter("all");
    setVoiceQuery("");
    setVoicesLoading(true);
    setProvider(nextProvider);
  }

  function handleLanguageChange(next: Language) {
    if (next === language) return;
    revokeAudio();
    setError(null);
    setLanguage(next);
    setGenderFilter("all");
    setUseCaseFilter("all");
    setVoiceQuery("");
    const match = voices.find((voice) => voice.languages.includes(next));
    setVoiceId(match?.voiceId ?? "");
  }

  function handleVoiceChange(nextVoiceId: string) {
    revokeAudio();
    setError(null);
    setVoiceId(nextVoiceId);
  }

  function handleTextChange(nextText: string) {
    revokeAudio();
    setError(null);
    setText(nextText);
  }

  function handleSpeedChange(nextSpeed: number) {
    revokeAudio();
    setError(null);
    setSpeed(nextSpeed);
  }

  async function handleGenerate() {
    if (inFlight.current || !canGenerate) return;
    inFlight.current = true;
    setGenerating(true);
    setError(null);
    revokeAudio();
    const requestProvider = provider;
    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, provider, voiceId: selectedVoiceId, language, speed }),
        cache: "no-store",
      });
      if (providerRef.current !== requestProvider) return;
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error ?? "Speech generation failed. Please try again.");
        return;
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      setAudioUrl(url);
      setAudioFilename(`my-voice-lab-${new Date().toISOString().slice(0, 10)}.mp3`);
    } catch {
      setError("Unable to reach the server. Your text has been kept.");
    } finally {
      setGenerating(false);
      inFlight.current = false;
    }
  }

  async function handleLogout() {
    revokeAudio();
    try {
      await fetch("/api/auth/logout", { method: "POST", cache: "no-store" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  async function copyVoiceId(voiceIdToCopy: string) {
    try {
      await navigator.clipboard.writeText(voiceIdToCopy);
      setCopiedId(voiceIdToCopy);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-8 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold tracking-tight">My Voice Lab</h1>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-line px-3 py-1.5 text-sm text-muted transition hover:border-accent hover:text-foreground"
        >
          Logout
        </button>
      </header>

      <main className="mt-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <ProviderSelector
              providers={providers.providers}
              value={provider}
              onChange={handleProviderChange}
            />
            <LanguageSelector value={language} onChange={handleLanguageChange} />
          </div>
          <span className="text-xs text-muted">Model: {activeProvider.modelId}</span>
        </div>

        {!activeProvider.supportsBengali && language === "bn" && (
          <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
            {activeProvider.id === "elevenlabs"
              ? `ELEVENLABS_MODEL_ID (${activeProvider.modelId}) is not documented as supporting Bengali. Set it to a v4 model such as eleven_v4.`
              : `${activeProvider.label} model (${activeProvider.modelId}) is not configured for Bengali.`}
          </p>
        )}

        <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
          {provider === "sarvam" && !voicesLoading && languageVoices.length > 0 && (
            <div className="mb-4 grid gap-2 sm:grid-cols-3">
              <input
                type="search"
                value={voiceQuery}
                onChange={(event) => setVoiceQuery(event.target.value)}
                placeholder="Search voices"
                aria-label="Search Sarvam voices"
                className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
              {showGenderFilter && (
                <select
                  value={genderFilter}
                  onChange={(event) =>
                    setGenderFilter(event.target.value as "all" | "male" | "female")
                  }
                  aria-label="Filter Sarvam voices by gender"
                  className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option value="all">Gender: All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              )}
              {useCaseOptions.length > 1 && (
                <select
                  value={useCaseFilter}
                  onChange={(event) => setUseCaseFilter(event.target.value)}
                  aria-label="Filter Sarvam voices by use case"
                  className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option value="all">Use case: All</option>
                  {useCaseOptions.map((useCase) => (
                    <option key={useCase} value={useCase}>
                      {useCase}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}
          <VoiceSelector
            voices={visibleVoices}
            value={selectedVoiceId}
            onChange={handleVoiceChange}
            loading={voicesLoading}
          />
          {voicesError && (
            <p role="alert" className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
              {voicesError}
            </p>
          )}
          {!voicesLoading && !voicesError && visibleVoices.length === 0 && (
            <p className="mt-3 text-sm text-muted">
              No verified voices for {language === "bn" ? "Bangla" : "English"} yet.
              {provider === "elevenlabs"
                ? " See Voice setup below for why the visible voices cannot be used."
                : ""}
            </p>
          )}
        </div>

        {provider === "elevenlabs" && !voicesLoading && discovered.length > 0 && voices.length === 0 && (
          <details className="rounded-xl border border-line bg-surface p-4">
            <summary className="cursor-pointer text-sm font-medium">
              Voice setup ({discovered.length} voices visible to your API key — reference only)
            </summary>
            <p className="mt-3 text-sm text-muted">
              These are visible to your API key, not verified for generation. Only
              voices that returned audio from ElevenLabs can be added to{" "}
              <code className="rounded bg-background px-1 py-0.5">config/voices.ts</code>{" "}
              with an editorial label and language tags.
            </p>
            {voicesNotice && <p className="mt-2 text-xs text-muted">{voicesNotice}</p>}
            <ul className="mt-3 flex flex-col gap-2">
              {discovered.map((voice) => (
                <li
                  key={voice.voiceId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-background px-3 py-2 text-sm"
                >
                  <div className="min-w-0">
                    <span className="font-medium">{voice.name}</span>
                    <span className="ml-2 font-mono text-xs text-muted">
                      {voice.voiceId}
                    </span>
                    {voice.planHint && (
                      <p className="mt-1 text-xs text-muted">{voice.planHint}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {voice.previewUrl && (
                      <audio controls preload="none" src={voice.previewUrl} className="h-8 w-40" />
                    )}
                    <button
                      type="button"
                      onClick={() => copyVoiceId(voice.voiceId)}
                      className="rounded border border-line px-2 py-1 text-xs text-accent hover:border-accent"
                    >
                      {copiedId === voice.voiceId ? "Copied" : "Copy ID"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </details>
        )}

        <ScriptEditor
          value={text}
          onChange={handleTextChange}
          language={language}
          maxChars={maxTextChars}
        />

        {activeProvider.supportsSpeed ? (
          <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <label htmlFor="speed-control" className="text-sm font-medium">
                {provider === "sarvam" ? "Pace" : "Speaking speed"}
              </label>
              <span className="text-sm tabular-nums text-muted">{speed.toFixed(2)}×</span>
            </div>
            <input
              id="speed-control"
              type="range"
              min={activeProvider.speedMin}
              max={activeProvider.speedMax}
              step={0.05}
              value={speed}
              onChange={(event) => handleSpeedChange(Number(event.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>
        ) : (
          <p className="text-xs text-muted">
            {provider === "sarvam" ? "Pace control" : "Speed control"} is disabled for{" "}
            {activeProvider.modelId}.
          </p>
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}

        {hasText && !voicesLoading && !voicesError && visibleVoices.length === 0 && (
          <p className="rounded-lg bg-background px-3 py-2 text-xs text-muted">
            {provider === "elevenlabs"
              ? `Generation needs a verified voice. The ${discovered.length} voices listed under Voice setup are reference IDs only; Voice Library voices cannot generate on the Free plan, and premade voices need available monthly credits.`
              : `Generation needs a verified ${activeProvider.label} voice.`}
          </p>
        )}

        <button
          type="button"
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {generating ? "Generating…" : "Generate speech"}
        </button>

        {audioUrl && <AudioResult url={audioUrl} filename={audioFilename} />}

        <p className="text-xs leading-relaxed text-muted">{activeProvider.creditNotice}</p>
      </main>
    </div>
  );
}
