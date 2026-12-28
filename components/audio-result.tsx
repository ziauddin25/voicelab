"use client";

import { AudioPlayer } from "@/components/audio-player";

export function AudioResult({
  url,
  filename,
}: {
  url: string;
  filename: string;
}) {
  return <AudioPlayer url={url} filename={filename} />;
}
