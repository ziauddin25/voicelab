"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "@/components/language-selector";

export type ManagedSarvamVoice = {
  voiceId: string;
  label: string;
  name?: string;
  language?: string;
  createdAt?: string;
  hasPreview?: boolean;
  previewUrl?: string;
  createdLocally?: boolean;
  fileName?: string;
};

const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_NAME_CHARS = 100;
const ALLOWED_EXTENSIONS = [".wav", ".mp3", ".m4a", ".aac", ".flac", ".opus", ".ogg", ".mulaw", ".alaw"];
const INPUT_CLASSES =
  "rounded-lg border border-line bg-surface-elevated px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/15";

type SarvamCustomVoiceManagerProps = {
  voices: ManagedSarvamVoice[];
  selectedVoiceId: string;
  language: Language;
  loading: boolean;
  onSelect: (voiceId: string) => void;
  onRefresh: () => Promise<void>;
};

export function SarvamCustomVoiceManager({
  voices,
  selectedVoiceId,
  language,
  loading,
  onSelect,
  onRefresh,
}: SarvamCustomVoiceManagerProps) {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [referenceLanguage, setReferenceLanguage] = useState<"bn-IN" | "en-IN">("en-IN");
  const [consent, setConsent] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const revokePreview = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreviewUrl(null);
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    if (!file) {
      setError("Select a reference audio file first.");
      return;
    }
    const lowerName = file.name.toLowerCase();
    if (!ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
      setError(
        "Unsupported file type. Upload WAV, MP3, M4A (AAC), FLAC, OPUS, OGG (Opus), AAC, MULAW or ALAW.",
      );
      return;
    }
    if (file.size === 0 || file.size > MAX_FILE_BYTES) {
      setError("Reference audio must be non-empty and 50 MB or smaller.");
      return;
    }
    if (name.trim().length < 1 || name.trim().length > MAX_NAME_CHARS) {
      setError(`Voice name must be between 1 and ${MAX_NAME_CHARS} characters.`);
      return;
    }
    if (!consent) {
      setError("Confirm you own this voice or have the speaker's explicit permission to clone it.");
      return;
    }

    setCreating(true);
    revokePreview();
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("name", name.trim());
      form.append("language", referenceLanguage);
      form.append("consent", "true");
      const response = await fetch("/api/sarvam-custom-voices", {
        method: "POST",
        body: form,
        cache: "no-store",
      });
      const body = (await response.json().catch(() => ({}))) as {
        voice?: { voiceId: string };
        error?: string;
      };
      if (!response.ok || !body.voice) {
        setError(body.error ?? "Unable to create the cloned voice.");
        return;
      }
      setFile(null);
      setName("");
      setConsent(false);
      setNotice("Voice cloned and saved in Sarvam. Select it to generate speech.");
      await onRefresh();
      onSelect(body.voice.voiceId);
    } catch {
      setError("Unable to reach the server.");
    } finally {
      setCreating(false);
    }
  }

  async function handlePreview(voiceId: string, previewLanguage: Language) {
    setError(null);
    setNotice(null);
    setBusyId(voiceId);
    revokePreview();
    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: "sarvam-custom",
          voiceId,
          language: previewLanguage,
          speed: 1,
          text:
            previewLanguage === "bn"
              ? "নমস্কার, এটি আমার কণ্ঠস্বরের একটি নমুনা।"
              : "Hello, this is a short preview of my cloned voice.",
        }),
        cache: "no-store",
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error ?? "Unable to preview this voice.");
        return;
      }
      const url = URL.createObjectURL(await response.blob());
      previewUrlRef.current = url;
      setPreviewUrl(url);
    } catch {
      setError("Unable to reach the server.");
    } finally {
      setBusyId(null);
    }
  }

  function startRename(voice: ManagedSarvamVoice) {
    setError(null);
    setNotice(null);
    setRenamingId(voice.voiceId);
    setRenameValue(voice.label);
  }

  async function handleRename(voiceId: string) {
    setError(null);
    setNotice(null);
    setBusyId(voiceId);
    try {
      const response = await fetch(
        `/api/sarvam-custom-voices/${encodeURIComponent(voiceId)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ displayName: renameValue.trim() }),
          cache: "no-store",
        },
      );
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setError(body.error ?? "Unable to rename this voice.");
        return;
      }
      setRenamingId(null);
      setNotice("Local display name updated. Sarvam does not expose a server-side rename endpoint.");
      await onRefresh();
    } catch {
      setError("Unable to reach the server.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(voice: ManagedSarvamVoice) {
    setError(null);
    setNotice(null);
    if (
      !window.confirm(
        `Delete "${voice.label}" from your Sarvam workspace? This removes the voice from Sarvam and frees a saved-voice slot.`,
      )
    ) {
      return;
    }
    setBusyId(voice.voiceId);
    revokePreview();
    try {
      const response = await fetch(
        `/api/sarvam-custom-voices/${encodeURIComponent(voice.voiceId)}`,
        { method: "DELETE", cache: "no-store" },
      );
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setError(body.error ?? "Unable to delete this voice.");
        return;
      }
      if (selectedVoiceId === voice.voiceId) onSelect("");
      setNotice("Cloned voice deleted.");
      await onRefresh();
    } catch {
      setError("Unable to reach the server.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <details className="rounded-xl border border-line bg-surface p-4" open>
      <summary className="cursor-pointer text-sm font-medium">Custom Voice Manager</summary>
      <p className="mt-2 text-xs leading-relaxed text-muted">
        Record 10–15 seconds of clean, single-speaker audio (WAV recommended; MP3, M4A/AAC, FLAC,
        OPUS, MULAW and ALAW also supported, max 50 MB). Clones are cross-lingual for Bengali and
        English. Requires <code className="rounded bg-surface-elevated px-1 py-0.5">SARVAM_API_KEY</code>.
      </p>

      <form onSubmit={handleCreate} className="mt-4 flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sarvam-clone-file" className="text-xs font-medium">
              Reference audio
            </label>
            <input
              id="sarvam-clone-file"
              type="file"
              accept={ALLOWED_EXTENSIONS.join(",")}
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              className={`${INPUT_CLASSES} file:mr-3 file:rounded file:border-0 file:bg-surface-elevated file:px-2 file:py-1 file:text-xs file:text-foreground`}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sarvam-clone-name" className="text-xs font-medium">
              Voice name
            </label>
            <input
              id="sarvam-clone-name"
              type="text"
              value={name}
              maxLength={MAX_NAME_CHARS}
              onChange={(event) => setName(event.target.value)}
              placeholder="My Bangla voice"
              className={INPUT_CLASSES}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sarvam-clone-language" className="text-xs font-medium">
              Reference language
            </label>
            <select
              id="sarvam-clone-language"
              value={referenceLanguage}
              onChange={(event) => setReferenceLanguage(event.target.value as "bn-IN" | "en-IN")}
              className={INPUT_CLASSES}
            >
              <option value="en-IN">English (en-IN)</option>
              <option value="bn-IN">Bengali (bn-IN)</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={creating}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-on-accent transition hover:bg-accent-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {creating ? "Creating…" : "Create cloned voice"}
          </button>
        </div>
        <label className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-0.5 accent-[var(--accent)]"
          />
          <span>
            I confirm this is my own voice or that I have the speaker&apos;s explicit permission to
            clone it, and I will follow Sarvam AI&apos;s consent and licensing requirements.
          </span>
        </label>
      </form>

      {error && (
        <p role="alert" className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mt-3 rounded-lg bg-surface-elevated px-3 py-2 text-xs text-muted">
          {notice}
        </p>
      )}
      {previewUrl && (
        <div className="mt-3 rounded-lg border border-line bg-surface-elevated p-3">
          <p className="mb-2 text-xs font-medium">Voice preview</p>
          <audio controls src={previewUrl} aria-label="Cloned voice preview" className="h-9 w-full" />
        </div>
      )}

      <div className="mt-4 border-t border-line pt-3">
        <h3 className="text-xs font-medium">Saved voices ({voices.length})</h3>
        {loading ? (
          <p className="mt-2 text-xs text-muted">Loading saved voices…</p>
        ) : voices.length === 0 ? (
          <p className="mt-2 text-xs text-muted">No saved Sarvam cloned voices yet.</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {voices.map((voice) => {
              const isBusy = busyId === voice.voiceId;
              const isRenaming = renamingId === voice.voiceId;
              return (
                <li
                  key={voice.voiceId}
                  className="flex flex-col gap-2 rounded-lg border border-line bg-surface-elevated p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      {isRenaming ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={renameValue}
                            maxLength={MAX_NAME_CHARS}
                            onChange={(event) => setRenameValue(event.target.value)}
                            aria-label="Local display name"
                            className={INPUT_CLASSES}
                          />
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleRename(voice.voiceId)}
                            className="rounded border border-accent px-2 py-1 text-xs text-accent hover:bg-accent/5 disabled:opacity-50"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setRenamingId(null)}
                            className="rounded border border-line px-2 py-1 text-xs text-muted"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <span className="font-medium">{voice.label}</span>
                      )}
                      <span className="ml-2 font-mono text-xs text-muted">{voice.voiceId}</span>
                      <p className="mt-1 text-xs text-muted">
                        Reference: {voice.language ?? "—"}
                        {voice.fileName ? ` · ${voice.fileName}` : ""}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onSelect(voice.voiceId)}
                        className={`rounded border px-2 py-1 text-xs ${
                          selectedVoiceId === voice.voiceId
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-line text-accent hover:border-accent"
                        } disabled:opacity-50`}
                      >
                        {selectedVoiceId === voice.voiceId ? "Selected" : "Use"}
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handlePreview(voice.voiceId, language)}
                        className="rounded border border-line px-2 py-1 text-xs text-accent hover:border-accent disabled:opacity-50"
                      >
                        {isBusy ? "Working…" : "Preview"}
                      </button>
                      {voice.hasPreview && voice.previewUrl && (
                        <audio
                          controls
                          preload="none"
                          src={voice.previewUrl}
                          aria-label={`Reference preview for ${voice.label}`}
                          className="h-8 w-36"
                        />
                      )}
                      {voice.createdLocally && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => startRename(voice)}
                          className="rounded border border-line px-2 py-1 text-xs text-muted hover:border-accent hover:text-foreground disabled:opacity-50"
                        >
                          Rename
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDelete(voice)}
                        className="rounded border border-line px-2 py-1 text-xs text-danger hover:border-danger disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <p className="mt-2 text-xs text-muted">
          Sarvam does not expose a rename endpoint; Rename updates only the local display name.
          Cloned voices are shared with your Sarvam workspace and count toward your plan&apos;s
          saved-voice limit.
        </p>
      </div>
    </details>
  );
}
