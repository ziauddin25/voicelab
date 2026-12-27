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
      <label htmlFor="provider-select" className="text-sm font-medium">
        Provider
      </label>
      <select
        id="provider-select"
        value={value}
        onChange={(event) => onChange(event.target.value as TtsProvider)}
        disabled={providers.length === 0}
        className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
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
