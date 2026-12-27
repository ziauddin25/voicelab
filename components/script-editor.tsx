"use client";

import type { Language } from "@/components/language-selector";

export function ScriptEditor({
  value,
  onChange,
  language,
  maxChars,
}: {
  value: string;
  onChange: (value: string) => void;
  language: Language;
  maxChars: number;
}) {
  const overLimit = value.length > maxChars;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="script-editor" className="text-sm font-medium">
          Script
        </label>
        <span
          className={`text-xs tabular-nums ${overLimit ? "text-danger" : "text-muted"}`}
        >
          {value.length} / {maxChars}
        </span>
      </div>
      <textarea
        id="script-editor"
        lang={language}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={
          language === "bn"
            ? "বাংলা লেখা এখানে লিখুন বা পেস্ট করুন…"
            : "Type or paste English text here…"
        }
        className={`min-h-[240px] w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-base leading-relaxed outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 ${
          language === "bn" ? "font-bengali" : ""
        }`}
      />
    </div>
  );
}
