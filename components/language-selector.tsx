"use client";

export type Language = "bn" | "en";

export function LanguageSelector({
  value,
  onChange,
}: {
  value: Language;
  onChange: (value: Language) => void;
}) {
  const next: Language = value === "bn" ? "en" : "bn";

  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={next === "bn" ? "Switch to Bangla" : "Switch to English"}
      className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-foreground transition hover:border-accent"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded bg-accent/15 text-[11px] font-semibold text-accent">
        {next === "bn" ? "অ" : "A"}
      </span>
      {next === "bn" ? "বাংলা" : "English"}
    </button>
  );
}
