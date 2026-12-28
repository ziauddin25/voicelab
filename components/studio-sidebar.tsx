"use client";

import { CloseIcon, HistoryIcon, LibraryIcon, MicIcon, SettingsIcon, StudioIcon } from "@/components/icons";
import type { StudioView } from "@/lib/browser/preferences";
import type { TtsProviderOption } from "@/lib/tts/types";

export const NAV_ITEMS: { id: StudioView; label: string; icon: typeof StudioIcon }[] = [
  { id: "studio", label: "Text to Speech", icon: StudioIcon },
  { id: "custom-voices", label: "Custom Voices", icon: MicIcon },
  { id: "library", label: "Voice Library", icon: LibraryIcon },
  { id: "history", label: "Generation History", icon: HistoryIcon },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

export function StudioSidebar({
  view,
  collapsed,
  mobileOpen,
  onChangeView,
  onCloseMobile,
  providers,
  onLogout,
}: {
  view: StudioView;
  collapsed: boolean;
  mobileOpen: boolean;
  onChangeView: (view: StudioView) => void;
  onCloseMobile: () => void;
  providers: TtsProviderOption[];
  onLogout: () => void;
}) {
  const configuredCount = providers.filter((provider) => provider.configured).length;

  function selectView(next: StudioView) {
    onChangeView(next);
    onCloseMobile();
  }

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 top-[57px] z-30 bg-black/60 lg:hidden" onClick={onCloseMobile} />
      )}

      <aside
        aria-label="Studio navigation"
        className={`fixed bottom-0 left-0 top-[57px] z-40 flex-col border-r border-line bg-sidebar transition-[width] duration-200 lg:static lg:top-0 lg:z-auto lg:flex ${
          mobileOpen ? "flex w-64" : "hidden"
        } ${collapsed ? "lg:w-[72px]" : "lg:w-60"}`}
      >
        <div className="flex items-center justify-end border-b border-line ps-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="rounded-lg border border-line p-1.5 text-muted"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-6 py-4 lg:pt-6">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectView(item.id)}
                title={collapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  collapsed ? "lg:justify-center lg:px-2" : ""
                } ${
                  active
                    ? "bg-accent text-on-accent"
                    : "text-muted hover:bg-surface-elevated hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className={`truncate ${collapsed ? "lg:hidden" : ""}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t border-line p-6">
          <div
            className={`rounded-lg border border-line bg-background px-3 py-2.5 ${
              collapsed ? "lg:hidden" : ""
            }`}
          >
            <p className="text-xs font-medium text-foreground">Providers ready</p>
            <p className="mt-1 text-xs text-muted">
              {configuredCount} of {providers.length} configured
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title={collapsed ? "Logout" : undefined}
            className={`rounded-lg border border-line px-3 py-2 text-left text-xs font-medium text-muted transition hover:border-danger hover:text-danger ${
              collapsed ? "lg:px-2 lg:text-center" : ""
            }`}
          >
            <span className={collapsed ? "lg:hidden" : ""}>Logout</span>
            {collapsed && <span className="hidden lg:inline">Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
