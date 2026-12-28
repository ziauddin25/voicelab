"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DownloadIcon, MuteIcon, PauseIcon, PlayIcon, VolumeIcon } from "@/components/icons";

const WAVEFORM_BARS = [
  0.28, 0.44, 0.62, 0.36, 0.78, 0.55, 0.92, 0.48, 0.7, 0.34, 0.84, 0.58, 0.42, 0.9, 0.66,
  0.38, 0.74, 0.52, 0.96, 0.6, 0.44, 0.8, 0.32, 0.68, 0.88, 0.5, 0.72, 0.36, 0.94, 0.56,
  0.42, 0.76, 0.62, 0.3, 0.86, 0.54, 0.7, 0.4, 0.9, 0.58, 0.46, 0.82, 0.34, 0.66, 0.52,
  0.78, 0.38, 0.6, 0.28,
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function AudioPlayer({
  url,
  filename,
  title,
  scriptPreview,
  providerName,
  voiceName,
  languageLabel,
  timestamp,
  compact = false,
  volume = 1,
  onVolumeChange,
  action,
}: {
  url: string;
  filename: string;
  title?: string;
  scriptPreview?: string;
  providerName?: string;
  voiceName?: string;
  languageLabel?: string;
  timestamp?: string;
  compact?: boolean;
  volume?: number;
  onVolumeChange?: (volume: number) => void;
  action?: ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted, url]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  }

  function handleSeek(nextTime: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  function handleVolume(nextVolume: number) {
    setMuted(false);
    onVolumeChange?.(nextVolume);
  }

  const progress = duration > 0 ? currentTime / duration : 0;
  const meta = [providerName, voiceName, languageLabel, timestamp].filter(Boolean);

  return (
    <section
      className={`rounded-xl border border-line bg-surface-elevated ${compact ? "p-3.5" : "p-4 sm:p-5"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {title && (
            <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          )}
          {scriptPreview && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{scriptPreview}</p>
          )}
          {meta.length > 0 && (
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted">
              {meta.map((item, index) => (
                <span key={`${item}-${index}`} className="inline-flex items-center gap-2">
                  {index > 0 && <span className="text-line">·</span>}
                  <span className={index === 0 ? "font-medium text-accent" : undefined}>
                    {item}
                  </span>
                </span>
              ))}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <a
            href={url}
            download={filename}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-medium text-accent transition hover:border-accent hover:bg-accent/10"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            MP3
          </a>
          {action}
        </div>
      </div>

      <div className={`flex items-center gap-3 ${compact ? "mt-3" : "mt-4"}`}>
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={playing ? "Pause audio" : "Play audio"}
          className={`flex shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition hover:bg-accent-secondary ${
            compact ? "h-9 w-9" : "h-11 w-11"
          }`}
        >
          {playing ? (
            <PauseIcon className={compact ? "h-4 w-4" : "h-5 w-5"} />
          ) : (
            <PlayIcon className={compact ? "h-4 w-4" : "h-5 w-5"} />
          )}
        </button>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div
            role="img"
            aria-label="Decorative waveform visualization"
            className={`flex items-center gap-[3px] ${compact ? "h-7" : "h-10"}`}
          >
            {WAVEFORM_BARS.map((height, index) => (
              <span
                key={index}
                aria-hidden="true"
                style={{ height: `${Math.round(height * 100)}%` }}
                className={`w-full min-w-[2px] max-w-[5px] rounded-full transition-colors duration-150 ${
                  index / WAVEFORM_BARS.length <= progress ? "bg-accent" : "bg-accent-secondary/35"
                }`}
              />
            ))}
          </div>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.05}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => handleSeek(Number(event.target.value))}
            disabled={duration === 0}
            aria-label="Audio progress"
            className="h-1.5 w-full cursor-pointer disabled:cursor-default"
          />
          <div className="flex items-center justify-between text-xs tabular-nums text-muted">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted || volume === 0 ? "Unmute" : "Mute"}
            className="text-muted transition hover:text-accent"
          >
            {muted || volume === 0 ? (
              <MuteIcon className="h-4 w-4" />
            ) : (
              <VolumeIcon className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(event) => handleVolume(Number(event.target.value))}
            aria-label="Volume"
            className="w-24 cursor-pointer"
          />
        </div>
      )}

      <audio
        ref={audioRef}
        src={url}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        className="hidden"
      />
    </section>
  );
}
