"use client";

import type { ReactNode } from "react";
import type { Language } from "@/components/language-selector";

export type DraftSaveStatus = "idle" | "saving" | "saved" | "error";

export function ScriptEditor({
  value,
  onChange,
  language,
  maxChars,
  saveStatus = "idle",
  action,
}: {
  value: string;
  onChange: (value: string) => void;
  language: Language;
  maxChars: number;
  saveStatus?: DraftSaveStatus;
  action?: ReactNode;
}) {
  const overLimit = value.length > maxChars;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="script-editor" className="text-xs font-medium uppercase tracking-wider text-muted">
          Script
        </label>
        <div className="flex items-center gap-3 text-xs tabular-nums">
          <span className={saveStatus === "saving" ? "text-accent" : saveStatus === "error" ? "text-danger" : "text-muted"}>
            {saveStatus === "saving"
              ? "Saving…"
              : saveStatus === "saved"
                ? "Saved"
                : saveStatus === "error"
                  ? "Save failed"
                  : ""}
          </span>
          <span className={overLimit ? "text-danger" : "text-muted"}>
            {value.length} / {maxChars}
          </span>
          {action}
        </div>
      </div>
      <textarea
        id="script-editor"
        lang={language}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={
          language === "bn"
            ? "বাংলা লেখা এখানে লিখুন বা পেস্ট করুন…"
            : "Type or paste your script here…"
        }
        className={`min-h-[300px] w-full resize-y rounded-xl border border-line bg-surface-elevated px-5 py-4 text-lg leading-relaxed text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent/15 sm:text-xl ${
          language === "bn" ? "font-bengali" : ""
        }`}
      />
    </div>
  );
}
