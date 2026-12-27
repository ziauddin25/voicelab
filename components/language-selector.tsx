"use client";

export type Language = "bn" | "en";

export function LanguageSelector({
  value,
  onChange,
}: {
  value: Language;
  onChange: (value: Language) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Language"
      className="inline-flex rounded-lg border border-line bg-background p-1"
    >
      {(["bn", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          role="tab"
          aria-selected={value === code}
          onClick={() => onChange(code)}
          className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${
            value === code
              ? "bg-accent text-white"
              : "text-muted hover:text-foreground"
          }`}
        >
          {code === "bn" ? "বাংলা" : "English"}
        </button>
      ))}
    </div>
  );
}
