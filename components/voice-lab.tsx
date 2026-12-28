"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { LanguageSelector, type Language } from "@/components/language-selector";
import { CustomVoicesView } from "@/components/custom-voices-view";
import { GenerationHistoryView } from "@/components/generation-history-view";
import { PlayIcon } from "@/components/icons";
import { ProviderSelector } from "@/components/provider-selector";
import { RecentResults } from "@/components/recent-results";
import { SarvamCustomVoiceManager } from "@/components/sarvam-custom-voice-manager";
import { ScriptEditor, type DraftSaveStatus } from "@/components/script-editor";
import { SettingsView } from "@/components/settings-view";
import type { DiscoveredVoice, StudioVoice } from "@/components/studio-types";
import { StudioSidebar } from "@/components/studio-sidebar";
import { StudioTopbar } from "@/components/studio-topbar";
import { VoiceLibraryView } from "@/components/voice-library-view";
import { VoiceSelector, type VoiceOption } from "@/components/voice-selector";
import {
  clearGenerations,
  createGenerationId,
  deleteGeneration,
  listGenerations,
  loadDraft,
  pruneExpiredWorkspace,
  saveDraft,
  saveGeneration,
  type GenerationRecord,
} from "@/lib/browser/workspace-db";
import {
  loadPreferredView,
  loadSidebarCollapsed,
  loadVolume,
  savePreferredView,
  saveSidebarCollapsed,
  saveVolume,
  type StudioView,
} from "@/lib/browser/preferences";
import type { TtsProvider, TtsProviderOptions } from "@/lib/tts/types";

type VoicesResponse = {
  voices: VoiceOption[];
  discovered: DiscoveredVoice[];
  notice: string;
  error?: string;
};

type ProviderMeta = {
  discovered: DiscoveredVoice[];
  notice: string | null;
  error: string | null;
};

type VoiceLabProps = {
  maxTextChars: number;
  providers: TtsProviderOptions;
};

type ProviderVoiceMap = Record<TtsProvider, VoiceOption[]>;

const EMPTY_VOICES: VoiceOption[] = [];
const EMPTY_META: ProviderMeta = { discovered: [], notice: null, error: null };
const noopSubscribe = () => () => {};

const SAMPLE_TEXTS: Record<Language, string> = {
  en: "Hello, this is a short preview of my voice.",
  bn: "নমস্কার, এটি আমার কণ্ঠস্বরের একটি সংক্ষিপ্ত নমুনা।",
};

export function VoiceLab({ maxTextChars, providers }: VoiceLabProps) {
  const storedView = useSyncExternalStore(noopSubscribe, loadPreferredView, () => "studio" as StudioView);
  const storedVolume = useSyncExternalStore(noopSubscribe, loadVolume, () => 1);
  const storedSidebarCollapsed = useSyncExternalStore(noopSubscribe, loadSidebarCollapsed, () => false);
  const [viewOverride, setViewOverride] = useState<StudioView | null>(null);
  const [volumeOverride, setVolumeOverride] = useState<number | null>(null);
  const [sidebarOverride, setSidebarOverride] = useState<boolean | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const view = viewOverride ?? storedView;
  const volume = volumeOverride ?? storedVolume;
  const sidebarCollapsed = sidebarOverride ?? storedSidebarCollapsed;
  const [provider, setProvider] = useState<TtsProvider>(providers.defaultProvider);
  const activeProvider =
    providers.providers.find((entry) => entry.id === provider) ?? providers.providers[0];
  const [language, setLanguage] = useState<Language>(
    activeProvider.supportsBengali ? "bn" : "en",
  );
  const [voicesByProvider, setVoicesByProvider] = useState<ProviderVoiceMap>(() =>
    Object.fromEntries(providers.providers.map((item) => [item.id, []])) as unknown as ProviderVoiceMap,
  );
  const [providerMeta, setProviderMeta] = useState<Partial<Record<TtsProvider, ProviderMeta>>>({});
  const [hiddenDiscoveredIds, setHiddenDiscoveredIds] = useState<string[]>([]);
  const [voicesLoading, setVoicesLoading] = useState(true);
  const [voiceId, setVoiceId] = useState("");
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all");
  const [useCaseFilter, setUseCaseFilter] = useState("all");
  const [voiceQuery, setVoiceQuery] = useState("");
  const [text, setText] = useState("");
  const [speed, setSpeed] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<DraftSaveStatus>("idle");
  const [hydrated, setHydrated] = useState(false);
  const [generations, setGenerations] = useState<GenerationRecord[]>([]);
  const [audioUrls, setAudioUrls] = useState<Record<string, string>>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewLabel, setPreviewLabel] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const router = useRouter();
  const inFlight = useRef(false);
  const urlsRef = useRef<Map<string, string>>(new Map());
  const previewObjectUrlRef = useRef<string | null>(null);
  const languageRef = useRef(language);
  const providerRef = useRef(provider);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    providerRef.current = provider;
  }, [provider]);

  const syncAudioUrls = useCallback(() => {
    setAudioUrls(Object.fromEntries(urlsRef.current));
  }, []);

  const revokeGenerationUrl = useCallback(
    (id: string) => {
      const url = urlsRef.current.get(id);
      if (url) {
        URL.revokeObjectURL(url);
        urlsRef.current.delete(id);
        syncAudioUrls();
      }
    },
    [syncAudioUrls],
  );

  const revokeAllGenerationUrls = useCallback(() => {
    for (const url of urlsRef.current.values()) {
      URL.revokeObjectURL(url);
    }
    urlsRef.current.clear();
    syncAudioUrls();
  }, [syncAudioUrls]);

  const clearPreview = useCallback(() => {
    if (previewObjectUrlRef.current) {
      URL.revokeObjectURL(previewObjectUrlRef.current);
      previewObjectUrlRef.current = null;
    }
    setPreviewUrl(null);
    setPreviewLabel(null);
    setPreviewError(null);
  }, []);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      for (const url of urls.values()) {
        URL.revokeObjectURL(url);
      }
      urls.clear();
      if (previewObjectUrlRef.current) URL.revokeObjectURL(previewObjectUrlRef.current);
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function restoreWorkspace() {
      try {
        await pruneExpiredWorkspace();
        const [draft, records] = await Promise.all([loadDraft(), listGenerations()]);
        if (!active) return;
        if (draft) {
          if (providers.providers.some((entry) => entry.id === draft.provider)) {
            setProvider(draft.provider);
            providerRef.current = draft.provider;
          }
          setLanguage(draft.language);
          languageRef.current = draft.language;
          setText(draft.text);
          setSpeed(draft.speed);
          setVoiceId(draft.voiceId);
        }
        for (const record of records) {
          if (record.audio instanceof Blob) {
            urlsRef.current.set(record.id, URL.createObjectURL(record.audio));
          }
        }
        setGenerations(records);
        syncAudioUrls();
      } catch {
        if (active) setSaveStatus("error");
      } finally {
        if (active) setHydrated(true);
      }
    }
    void restoreWorkspace();
    return () => {
      active = false;
    };
  }, [providers, syncAudioUrls]);

  const fetchProviderVoices = useCallback(async (targetProvider: TtsProvider) => {
    const response = await fetch(`/api/voices?provider=${encodeURIComponent(targetProvider)}`, {
      cache: "no-store",
    });
    const body = (await response.json().catch(() => ({}))) as VoicesResponse;
    if (!response.ok) {
      throw new Error(body.error ?? "Unable to load voices.");
    }
    return body;
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    let active = true;
    async function loadAllVoices() {
      const results = await Promise.all(
        providers.providers.map(async (entry) => {
          try {
            return [entry.id, await fetchProviderVoices(entry.id)] as const;
          } catch (caught) {
            return [entry.id, caught instanceof Error ? caught.message : "Unable to load voices."] as const;
          }
        }),
      );
      if (!active) return;
      const nextVoices = {} as ProviderVoiceMap;
      const nextMeta = {} as Partial<Record<TtsProvider, ProviderMeta>>;
      for (const [id, result] of results) {
        if (typeof result === "string") {
          nextVoices[id] = [];
          nextMeta[id] = { discovered: [], notice: null, error: result };
        } else {
          nextVoices[id] = result.voices ?? [];
          nextMeta[id] = {
            discovered: result.discovered ?? [],
            notice: result.notice ?? null,
            error: null,
          };
        }
      }
      setVoicesByProvider(nextVoices);
      setProviderMeta(nextMeta);
      const activeVoices = nextVoices[providerRef.current] ?? [];
      setVoiceId((current) =>
        current && activeVoices.some((voice) => voice.voiceId === current)
          ? current
          : (activeVoices.find((voice) => voice.languages.includes(languageRef.current))
              ?.voiceId ?? ""),
      );
      setVoicesLoading(false);
    }
    void loadAllVoices();
    return () => {
      active = false;
    };
  }, [hydrated, providers, fetchProviderVoices]);

  const voices = useMemo(
    () => voicesByProvider[provider] ?? EMPTY_VOICES,
    [voicesByProvider, provider],
  );
  const activeMeta = providerMeta[provider] ?? EMPTY_META;
  const voicesNotice = activeMeta.notice;
  const voicesError = activeMeta.error;
  const discovered = useMemo(
    () => activeMeta.discovered.filter((voice) => !hiddenDiscoveredIds.includes(voice.voiceId)),
    [activeMeta.discovered, hiddenDiscoveredIds],
  );

  const languageVoices = useMemo(
    () =>
      voices.filter(
        (voice) =>
          voice.languages.includes(language) || provider === "custom" || provider === "sarvam-custom",
      ),
    [voices, language, provider],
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
  const selectedVoice = visibleVoices.find((voice) => voice.voiceId === selectedVoiceId);
  const maxTextCharsForProvider = activeProvider.maxTextChars ?? maxTextChars;
  const hasText = text.trim().length > 0;
  const withinLimit = text.length <= maxTextCharsForProvider;
  const canGenerate =
    hasText && withinLimit && Boolean(selectedVoiceId) && !generating && !voicesLoading;

  useEffect(() => {
    if (!hydrated) return;
    queueMicrotask(() => setSaveStatus("saving"));
    let active = true;
    const timer = window.setTimeout(() => {
      void saveDraft({ text, provider, voiceId: selectedVoiceId, language, speed })
        .then(() => {
          if (active) setSaveStatus("saved");
        })
        .catch(() => {
          if (active) setSaveStatus("error");
        });
    }, 500);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [hydrated, text, provider, selectedVoiceId, language, speed]);

  useEffect(() => {
    if (!hydrated) return;
    const interval = window.setInterval(async () => {
      try {
        const removed = await pruneExpiredWorkspace();
        if (removed === 0) return;
        const records = await listGenerations();
        const validIds = new Set(records.map((record) => record.id));
        for (const id of Array.from(urlsRef.current.keys())) {
          if (!validIds.has(id)) revokeGenerationUrl(id);
        }
        setGenerations(records);
      } catch {
        return;
      }
    }, 10 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, [hydrated, revokeGenerationUrl]);

  function handleToggleSidebar() {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      const next = !sidebarCollapsed;
      setSidebarOverride(next);
      saveSidebarCollapsed(next);
    } else {
      setMobileMenuOpen((value) => !value);
    }
  }

  function handleViewChange(next: StudioView) {
    setViewOverride(next);
    savePreferredView(next);
    setMobileMenuOpen(false);
    setError(null);
  }

  function handleProviderChange(nextProvider: TtsProvider) {
    if (nextProvider === provider) return;
    setError(null);
    clearPreview();
    setSpeed(1);
    setGenderFilter("all");
    setUseCaseFilter("all");
    setVoiceQuery("");
    setProvider(nextProvider);
    const nextVoices = voicesByProvider[nextProvider] ?? EMPTY_VOICES;
    setVoiceId(
      nextVoices.find((voice) => voice.languages.includes(languageRef.current))?.voiceId ?? "",
    );
    void fetchProviderVoices(nextProvider)
      .then((body) => {
        if (providerRef.current !== nextProvider) return;
        setVoicesByProvider((current) => ({ ...current, [nextProvider]: body.voices ?? [] }));
        setProviderMeta((current) => ({
          ...current,
          [nextProvider]: {
            discovered: body.discovered ?? [],
            notice: body.notice ?? null,
            error: null,
          },
        }));
        setVoiceId((current) =>
          current && body.voices.some((voice) => voice.voiceId === current)
            ? current
            : (body.voices.find((voice) => voice.languages.includes(languageRef.current))
                ?.voiceId ?? ""),
        );
      })
      .catch((caught: unknown) => {
        if (providerRef.current !== nextProvider) return;
        setProviderMeta((current) => ({
          ...current,
          [nextProvider]: {
            discovered: [],
            notice: null,
            error: caught instanceof Error ? caught.message : "Unable to load voices.",
          },
        }));
      });
  }

  function handleLanguageChange(next: Language) {
    if (next === language) return;
    setError(null);
    setLanguage(next);
    setGenderFilter("all");
    setUseCaseFilter("all");
    setVoiceQuery("");
    const match = voices.find((voice) => voice.languages.includes(next));
    setVoiceId(match?.voiceId ?? "");
  }

  function handleVoiceChange(nextVoiceId: string) {
    setError(null);
    setVoiceId(nextVoiceId);
  }

  function handleVolumeChange(nextVolume: number) {
    setVolumeOverride(nextVolume);
    saveVolume(nextVolume);
  }

  const refreshSarvamCustomVoices = useCallback(async () => {
    setVoicesLoading(true);
    try {
      const body = await fetchProviderVoices("sarvam-custom");
      setVoicesByProvider((current) => ({ ...current, "sarvam-custom": body.voices ?? [] }));
      setProviderMeta((current) => ({
        ...current,
        "sarvam-custom": {
          discovered: body.discovered ?? [],
          notice: body.notice ?? null,
          error: null,
        },
      }));
      setVoiceId((current) =>
        body.voices.some((voice) => voice.voiceId === current)
          ? current
          : (body.voices[0]?.voiceId ?? ""),
      );
    } catch (caught) {
      setProviderMeta((current) => ({
        ...current,
        "sarvam-custom": {
          discovered: [],
          notice: null,
          error: caught instanceof Error ? caught.message : "Unable to load voices.",
        },
      }));
    } finally {
      setVoicesLoading(false);
    }
  }, [fetchProviderVoices]);

  async function handleGenerate() {
    if (inFlight.current || !canGenerate) return;
    inFlight.current = true;
    setGenerating(true);
    setError(null);
    const requestProvider = provider;
    const requestVoiceId = selectedVoiceId;
    const requestLanguage = language;
    const requestText = text;
    const requestSpeed = speed;
    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: requestText,
          provider: requestProvider,
          voiceId: requestVoiceId,
          language: requestLanguage,
          speed: requestSpeed,
        }),
        cache: "no-store",
      });
      if (providerRef.current !== requestProvider) return;
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error ?? "Speech generation failed. Please try again.");
        return;
      }
      const blob = await response.blob();
      const record: GenerationRecord = {
        id: createGenerationId(),
        text: requestText.trim(),
        provider: requestProvider,
        providerLabel: activeProvider.label,
        voiceId: requestVoiceId,
        voiceLabel: selectedVoice?.label ?? requestVoiceId,
        language: requestLanguage,
        speed: requestSpeed,
        createdAt: Date.now(),
        filename: `my-voice-lab-${new Date().toISOString().slice(0, 10)}.mp3`,
        audio: blob,
      };
      let saved = true;
      try {
        await saveGeneration(record);
      } catch {
        saved = false;
      }
      urlsRef.current.set(record.id, URL.createObjectURL(blob));
      syncAudioUrls();
      setGenerations((current) => [record, ...current]);
      if (!saved) setError("Speech generated, but this browser could not save it locally.");
    } catch {
      setError("Unable to reach the server. Your text has been kept.");
    } finally {
      setGenerating(false);
      inFlight.current = false;
    }
  }

  async function handleDeleteGeneration(id: string) {
    try {
      await deleteGeneration(id);
    } catch {
      setError("Unable to remove this generation from local storage.");
      return;
    }
    revokeGenerationUrl(id);
    setGenerations((current) => current.filter((record) => record.id !== id));
  }

  async function handleClearHistory() {
    if (
      !window.confirm(
        "Clear all generated audio history from this browser? Saved custom voices are not affected.",
      )
    ) {
      return;
    }
    try {
      await clearGenerations();
    } catch {
      setError("Unable to clear local generation history.");
      return;
    }
    revokeAllGenerationUrls();
    setGenerations([]);
  }

  async function handlePreviewVoice(voice: StudioVoice, targetProvider: TtsProvider) {
    clearPreview();
    setPreviewLabel(`${voice.label} · voice preview`);
    if (voice.previewUrl) {
      setPreviewUrl(voice.previewUrl);
      return;
    }
    if (targetProvider !== "sarvam-custom" && targetProvider !== "custom") {
      setPreviewError("No audio preview is available for this voice.");
      setPreviewLabel(null);
      return;
    }
    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: SAMPLE_TEXTS[language],
          provider: targetProvider,
          voiceId: voice.voiceId,
          language,
          speed: 1,
        }),
        cache: "no-store",
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setPreviewError(body.error ?? "Voice preview is unavailable.");
        setPreviewLabel(null);
        return;
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      previewObjectUrlRef.current = url;
      setPreviewUrl(url);
    } catch {
      setPreviewError("Unable to reach the server for a voice preview.");
      setPreviewLabel(null);
    }
  }

  function handleSelectVoiceFromLibrary(targetProvider: TtsProvider, voice: StudioVoice) {
    setProvider(targetProvider);
    setVoiceId(voice.voiceId);
    if (!voice.languages.includes(language) && voice.languages.length > 0) {
      setLanguage(voice.languages[0]);
    }
    setViewOverride("studio");
    savePreferredView("studio");
    setError(null);
  }

  async function handleLogout() {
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

  const sarvamCustomManagerVoices = voicesByProvider["sarvam-custom"] ?? EMPTY_VOICES;
  const elevenlabsCustomVoices = voicesByProvider["custom"] ?? EMPTY_VOICES;

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background">
      <StudioTopbar
        providerOption={activeProvider}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={handleToggleSidebar}
      />

      <div className="flex min-h-0 flex-1">
        <StudioSidebar
          view={view}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileMenuOpen}
          onChangeView={handleViewChange}
          onCloseMobile={() => setMobileMenuOpen(false)}
          providers={providers.providers}
          onLogout={() => void handleLogout()}
        />

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">
            {view === "studio" && (
              <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
                <div className="flex min-w-0 flex-col gap-5">
                  <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Text to Speech
                    </h1>
                    <p className="mt-1 text-sm text-muted">
                      Turn your text into natural speech with AI-powered voice generation.
                    </p>
                  </div>

                  <section className="rounded-xl border border-line bg-surface p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <ProviderSelector
                        providers={providers.providers}
                        value={provider}
                        onChange={handleProviderChange}
                      />
                      <LanguageSelector value={language} onChange={handleLanguageChange} />
                    </div>

                    {!activeProvider.supportsBengali && language === "bn" && (
                      <p className="mt-3 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
                        {provider === "elevenlabs"
                          ? `ELEVENLABS_MODEL_ID (${activeProvider.modelId}) is not documented as supporting Bengali. Set it to a v4 model such as eleven_v4.`
                          : `${activeProvider.label} model (${activeProvider.modelId}) is not configured for Bengali.`}
                      </p>
                    )}

                    {previewError && (
                      <p role="alert" className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
                        {previewError}
                      </p>
                    )}
                    {previewUrl && previewLabel && (
                      <div className="mt-3 rounded-lg border border-line bg-background p-3">
                        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">
                          {previewLabel}
                        </p>
                        <audio controls preload="none" src={previewUrl} className="h-9 w-full" />
                      </div>
                    )}

                    <div className="mt-4 border-t border-line pt-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-xs font-medium uppercase tracking-wider text-muted">
                          Voice
                        </h2>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              selectedVoice && void handlePreviewVoice(selectedVoice, provider)
                            }
                            disabled={!selectedVoice}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-medium text-accent transition hover:border-accent disabled:opacity-50"
                          >
                            <PlayIcon className="h-3.5 w-3.5" />
                            Preview voice
                          </button>
                          <button
                            type="button"
                            onClick={() => handleViewChange("library")}
                            className="text-xs font-medium text-accent transition hover:text-foreground"
                          >
                            Voice Library →
                          </button>
                        </div>
                      </div>
                      {provider === "sarvam" && !voicesLoading && languageVoices.length > 0 && (
                        <div className="mb-3 grid gap-2 sm:grid-cols-3">
                          <input
                            type="search"
                            value={voiceQuery}
                            onChange={(event) => setVoiceQuery(event.target.value)}
                            placeholder="Search voices"
                            aria-label="Search Sarvam voices"
                            className="rounded-lg border border-line bg-surface-elevated px-3 py-2 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/15"
                          />
                          {showGenderFilter && (
                            <select
                              value={genderFilter}
                              onChange={(event) =>
                                setGenderFilter(event.target.value as "all" | "male" | "female")
                              }
                              aria-label="Filter Sarvam voices by gender"
                              className="rounded-lg border border-line bg-surface-elevated px-3 py-2 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/15"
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
                              className="rounded-lg border border-line bg-surface-elevated px-3 py-2 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/15"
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
                      {provider === "sarvam-custom" && (
                        <button
                          type="button"
                          onClick={() => handleViewChange("custom-voices")}
                          className="mt-2 text-xs font-medium text-accent transition hover:text-foreground"
                        >
                          Manage Custom Voices →
                        </button>
                      )}
                      {!voicesLoading && voicesError && (
                        <p role="alert" className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
                          {voicesError}
                        </p>
                      )}
                      {!voicesLoading && !voicesError && visibleVoices.length === 0 && (
                        <p className="mt-3 text-sm text-muted">
                          No verified voices for {language === "bn" ? "Bangla" : "English"} yet.
                          {provider === "elevenlabs"
                            ? " See the Voice Library for voice setup details."
                            : ""}
                        </p>
                      )}
                    </div>
                  </section>

                  <ScriptEditor
                    value={text}
                    onChange={(nextText) => {
                      setText(nextText);
                      setError(null);
                    }}
                    language={language}
                    maxChars={maxTextCharsForProvider}
                    saveStatus={saveStatus}
                    action={
                      <button
                        type="button"
                        onClick={() => {
                          setText("");
                          setError(null);
                        }}
                        disabled={!text}
                        className="border-l border-line pl-3 font-medium text-muted transition hover:text-danger disabled:opacity-40"
                      >
                        Clear text
                      </button>
                    }
                  />

                  {activeProvider.supportsSpeed && (
                    <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4">
                      <div className="flex items-center justify-between">
                        <label htmlFor="speed-control" className="text-sm font-medium text-foreground">
                          {provider === "sarvam" || provider === "sarvam-custom"
                            ? "Pace"
                            : "Speaking speed"}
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
                        onChange={(event) => {
                          setSpeed(Number(event.target.value));
                          setError(null);
                        }}
                        className="w-full accent-[var(--accent)]"
                      />
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
                      {error}
                    </p>
                  )}

                  {hasText && !voicesLoading && !voicesError && visibleVoices.length === 0 && (
                    <p className="rounded-lg border border-line bg-surface px-3 py-2 text-xs text-muted">
                      {provider === "elevenlabs"
                        ? `Generation needs a verified voice. The ${discovered.length} voices listed in Voice Library are reference IDs only; Voice Library voices cannot generate on the Free plan, and premade voices need available monthly credits.`
                        : `Generation needs a verified ${activeProvider.label} voice.`}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleGenerate()}
                    disabled={!canGenerate}
                    className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition hover:bg-accent-secondary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {generating ? "Generating…" : "Generate Speech"}
                  </button>
                </div>

                <div className="min-w-0">
                  <RecentResults
                    generations={generations}
                    audioUrls={audioUrls}
                    volume={volume}
                    onVolumeChange={handleVolumeChange}
                    onDelete={(id) => void handleDeleteGeneration(id)}
                    onClear={() => void handleClearHistory()}
                  />
                </div>
              </div>
            )}

            {view === "custom-voices" && (
              <CustomVoicesView
                providers={providers.providers}
                sarvamCustomVoices={sarvamCustomManagerVoices}
                selectedVoiceId={selectedVoiceId}
                language={language}
                loading={voicesLoading}
                onSelect={handleVoiceChange}
                onRefresh={refreshSarvamCustomVoices}
                elevenlabsCustomVoices={elevenlabsCustomVoices}
                onPreviewVoice={(voice) => void handlePreviewVoice(voice, "custom")}
                onSelectVoice={(voice) => handleSelectVoiceFromLibrary("custom", voice)}
              />
            )}

            {view === "library" && (
              <VoiceLibraryView
                providers={providers.providers}
                activeProvider={provider}
                onSelectProvider={handleProviderChange}
                voicesByProvider={voicesByProvider}
                discovered={discovered}
                notice={voicesNotice}
                loading={voicesLoading}
                language={language}
                selectedVoiceId={selectedVoiceId}
                copiedId={copiedId}
                onSelectVoice={handleSelectVoiceFromLibrary}
                onPreviewVoice={(voice, targetProvider) => void handlePreviewVoice(voice, targetProvider)}
                onCopyDiscoveredVoice={(id) => void copyVoiceId(id)}
                onRemoveDiscoveredVoice={(id) =>
                  setHiddenDiscoveredIds((current) => [...current, id])
                }
                renderCustomManager={() => (
                  <div className="mb-5">
                    <SarvamCustomVoiceManager
                      voices={sarvamCustomManagerVoices}
                      selectedVoiceId={selectedVoiceId}
                      language={language}
                      loading={voicesLoading}
                      onSelect={handleVoiceChange}
                      onRefresh={refreshSarvamCustomVoices}
                    />
                  </div>
                )}
              />
            )}

            {view === "history" && (
              <GenerationHistoryView
                generations={generations}
                audioUrls={audioUrls}
                volume={volume}
                onVolumeChange={handleVolumeChange}
                onDelete={(id) => void handleDeleteGeneration(id)}
                onClear={() => void handleClearHistory()}
              />
            )}

            {view === "settings" && (
              <SettingsView
                providers={providers.providers}
                onLogout={() => void handleLogout()}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
