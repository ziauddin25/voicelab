"use client";

import { LogoMark, PanelLeftIcon } from "@/components/icons";
import type { TtsProviderOption } from "@/lib/tts/types";

export function StudioTopbar({
  providerOption,
  sidebarCollapsed,
  onToggleSidebar,
}: {
  providerOption: TtsProviderOption;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 flex h-[57px] shrink-0 items-center justify-between gap-3 border-b border-line bg-sidebar/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <LogoMark className="h-8 w-8 shrink-0" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
            My Voice Lab
          </p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted">Voice Studio</p>
        </div>
        {/* <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="ml-1 shrink-0 rounded-lg border border-line p-1.5 text-muted transition hover:border-accent hover:text-accent"
        >
          <PanelLeftIcon className="h-4 w-4" />
        </button> */}
      </div>
      <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="ml-1 shrink-0 rounded-lg border border-line p-1.5 text-muted transition hover:border-accent hover:text-accent"
        >
          <PanelLeftIcon className="h-4 w-4" />
        </button>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 sm:flex">
          <span
            className={`h-2 w-2 rounded-full ${
              providerOption.configured ? "bg-accent" : "bg-danger"
            }`}
          />
          <span className="text-xs font-medium text-muted">Provider</span>
          <span className="text-xs font-semibold text-foreground">{providerOption.label}</span>
        </div>
      </div>
    </header>
  );
}
