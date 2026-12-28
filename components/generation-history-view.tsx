"use client";

import { TrashIcon } from "@/components/icons";
import { AudioPlayer } from "@/components/audio-player";
import type { GenerationRecord } from "@/lib/browser/workspace-db";

function formatTimestamp(createdAt: number): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(createdAt));
}

export function GenerationHistoryView({
  generations,
  audioUrls,
  onDelete,
  onClear,
  volume,
  onVolumeChange,
}: {
  generations: GenerationRecord[];
  audioUrls: Record<string, string>;
  onDelete: (id: string) => void;
  onClear: () => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
}) {
  function handleClear() {
    if (
      !window.confirm(
        "Clear all generated audio history from this browser? Saved custom voices are not affected.",
      )
    ) {
      return;
    }
    onClear();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Generation History
          </h1>
          <p className="mt-1 text-sm text-muted">
            Generated MP3 files are saved in this browser for 48 hours.
          </p>
        </div>
        {generations.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-medium text-danger transition hover:border-danger"
          >
            <TrashIcon className="h-4 w-4" />
            Clear History
          </button>
        )}
      </div>

      {generations.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-10 text-center">
          <p className="text-sm font-medium text-foreground">No generations yet</p>
          <p className="mt-1 text-xs text-muted">
            Generated MP3 audio appears here and is kept for 48 hours.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {generations.map((record, index) => {
            const url = audioUrls[record.id];
            if (!url) return null;
            return (
              <AudioPlayer
                key={url}
                compact={index > 0}
                url={url}
                filename={record.filename}
                scriptPreview={record.text || "Untitled generation"}
                providerName={record.providerLabel}
                voiceName={record.voiceLabel}
                languageLabel={record.language === "bn" ? "বাংলা" : "English"}
                timestamp={formatTimestamp(record.createdAt)}
                volume={volume}
                onVolumeChange={index === 0 ? onVolumeChange : undefined}
                action={
                  <button
                    type="button"
                    onClick={() => onDelete(record.id)}
                    aria-label="Delete generation"
                    className="rounded-lg border border-line p-1.5 text-muted transition hover:border-danger hover:text-danger"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                  </button>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
