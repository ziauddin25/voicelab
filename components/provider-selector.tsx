"use client";

import type { TtsProvider, TtsProviderOption } from "@/lib/tts/types";

export function ProviderSelector({
  providers,
  value,
  onChange,
}: {
  providers: TtsProviderOption[];
  value: TtsProvider;
  onChange: (provider: TtsProvider) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="provider-select" className="text-xs font-medium uppercase tracking-wider text-muted">
        Provider
      </label>
      <select
        id="provider-select"
        value={value}
        onChange={(event) => onChange(event.target.value as TtsProvider)}
        disabled={providers.length === 0}
        className="min-w-[180px] rounded-lg border border-line bg-surface-elevated px-3 py-2.5 text-sm text-foreground outline-none transition hover:border-accent-secondary focus:border-accent focus:ring-1 focus:ring-accent/15 disabled:opacity-60"
      >
        {providers.map((provider) => (
          <option key={provider.id} value={provider.id}>
            {provider.label}
            {provider.configured ? "" : " (not configured)"}
          </option>
        ))}
      </select>
    </div>
  );
}
