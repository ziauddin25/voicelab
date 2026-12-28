"use client";

import { CheckIcon } from "@/components/icons";
import type { TtsProviderOption } from "@/lib/tts/types";

export function SettingsView({
  providers,
  onLogout,
}: {
  providers: TtsProviderOption[];
  onLogout: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted">
          Provider status and local workspace retention.
        </p>
      </div>

      <section className="rounded-xl border border-line bg-surface p-5">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted">Providers</h2>
        <ul className="mt-3 divide-y divide-line">
          {providers.map((provider) => (
            <li key={provider.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-foreground">{provider.label}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">{provider.modelId}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${
                  provider.configured
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-line bg-surface-elevated text-muted"
                }`}
              >
                {provider.configured && <CheckIcon className="h-3.5 w-3.5" />}
                {provider.configured ? "Configured" : "Not configured"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          API keys are read only on the server from environment variables and are never stored in
          the browser.
        </p>
      </section>

      <section className="rounded-xl border border-line bg-surface p-5">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted">
          Workspace retention
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Drafts and generated MP3 files are stored locally in your browser with IndexedDB and
          expire automatically after 48 hours. Saved custom voices, voice IDs, and provider
          configurations are never removed by this cleanup.
        </p>
      </section>

      <div className="lg:hidden">
        <button
          type="button"
          onClick={onLogout}
          className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-danger transition hover:border-danger"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
