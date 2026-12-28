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

export function RecentResults({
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
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-medium uppercase tracking-wider text-muted">Recent Results</h2>
          {generations.length > 0 && (
            <span className="rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] font-medium text-accent">
              {generations.length}
            </span>
          )}
        </div>
        {generations.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted transition hover:text-danger"
          >
            <TrashIcon className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {generations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-surface p-8 text-center">
          <p className="text-sm font-medium text-foreground">No results yet</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Generate speech to see your MP3 results here. They stay in this browser for 48 hours.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {generations.map((record, index) => {
            const url = audioUrls[record.id];
            if (!url) return null;
            const isLatest = index === 0;
            return (
              <AudioPlayer
                key={url}
                compact={!isLatest}
                url={url}
                filename={record.filename}
                scriptPreview={record.text || "Untitled generation"}
                providerName={record.providerLabel}
                voiceName={record.voiceLabel}
                languageLabel={record.language === "bn" ? "বাংলা" : "English"}
                timestamp={formatTimestamp(record.createdAt)}
                volume={volume}
                onVolumeChange={isLatest ? onVolumeChange : undefined}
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
    </section>
  );
}
