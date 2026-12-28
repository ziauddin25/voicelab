export type StudioView = "studio" | "custom-voices" | "library" | "history" | "settings";

const VIEW_KEY = "mvl:view";
const VOLUME_KEY = "mvl:volume";
const SIDEBAR_KEY = "mvl:sidebar-collapsed";

const VIEWS: StudioView[] = ["studio", "custom-voices", "library", "history", "settings"];

export function loadPreferredView(): StudioView {
  try {
    const value = window.localStorage.getItem(VIEW_KEY);
    return VIEWS.includes(value as StudioView) ? (value as StudioView) : "studio";
  } catch {
    return "studio";
  }
}

export function savePreferredView(view: StudioView): void {
  try {
    window.localStorage.setItem(VIEW_KEY, view);
  } catch {
    return;
  }
}

export function loadVolume(): number {
  try {
    const value = Number(window.localStorage.getItem(VOLUME_KEY));
    return Number.isFinite(value) && value >= 0 && value <= 1 ? value : 1;
  } catch {
    return 1;
  }
}

export function saveVolume(volume: number): void {
  try {
    window.localStorage.setItem(VOLUME_KEY, String(volume));
  } catch {
    return;
  }
}

export function loadSidebarCollapsed(): boolean {
  try {
    return window.localStorage.getItem(SIDEBAR_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveSidebarCollapsed(collapsed: boolean): void {
  try {
    window.localStorage.setItem(SIDEBAR_KEY, collapsed ? "1" : "0");
  } catch {
    return;
  }
}
