"use client";

export function AudioResult({
  url,
  filename,
}: {
  url: string;
  filename: string;
}) {
  return (
    <section className="rounded-xl border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-medium">Generated audio</h2>
        <a
          href={url}
          download={filename}
          className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium text-accent transition hover:border-accent hover:bg-accent/5"
        >
          Download MP3
        </a>
      </div>
      <audio controls src={url} aria-label="Generated speech" className="mt-3 w-full" />
    </section>
  );
}
