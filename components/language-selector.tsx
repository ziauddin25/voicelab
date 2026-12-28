"use client";

import { GlobeIcon } from "@/components/icons";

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
      className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent"
    >
      <GlobeIcon className="h-4 w-4 text-accent" />
      {next === "bn" ? "বাংলা" : "English"}
    </button>
  );
}
