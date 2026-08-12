"use client";

import type { Widget } from "./widgets";

// A browser-local override of the build-time data/widgets.json. Because the
// site is a static GitHub Pages export, there is no server to persist edits to.
// This lets you add/edit snippets and see them live in YOUR browser for testing
// without a commit + rebuild. To publish for every visitor, use "Copy config
// JSON" and commit it to data/widgets.json.

const STORAGE_KEY = "wbpl-widgets";
// "Safe mode" kill switch. Snippets are injected as raw HTML, so a third-party
// embed's stylesheet lands in the page unlayered and outranks every Tailwind
// utility — enough to repaint the header and body text. This flag lets a visitor
// switch every embed off for their own browser and get the site back.
const DISABLED_KEY = "wbpl-widgets-disabled";
// Fires on same-tab saves; the native "storage" event covers other tabs.
const CHANGE_EVENT = "wbpl-widgets-changed";

function normalize(value: unknown): Widget[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((w): w is Record<string, unknown> => !!w && typeof w === "object")
    .map((w) => ({
      id: String(w.id ?? ""),
      name: String(w.name ?? ""),
      code: String(w.code ?? ""),
      enabled: Boolean(w.enabled),
    }))
    .filter((w) => w.id);
}

// Returns the locally-saved snippets, or null when this browser has none saved
// (callers fall back to the build-time list in that case).
export function loadLocalWidgets(): Widget[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalize(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveLocalWidgets(widgets: Widget[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalize(widgets)));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

// Drops the local override so the page reverts to the published config.
export function clearLocalWidgets(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function hasLocalWidgets(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(STORAGE_KEY) != null;
}

// Safe mode: when on, WidgetInjector injects nothing at all.
export function areWidgetsDisabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(DISABLED_KEY) === "1";
  } catch {
    return false;
  }
}

export function setWidgetsDisabled(disabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (disabled) window.localStorage.setItem(DISABLED_KEY, "1");
    else window.localStorage.removeItem(DISABLED_KEY);
  } catch {
    /* storage unavailable — nothing to persist */
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

// Full reset: drop the local override *and* leave safe mode, back to the
// published data/widgets.json.
export function resetWidgetOverrides(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(DISABLED_KEY);
  } catch {
    /* storage unavailable — nothing to clear */
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

// Calls `cb` whenever the local override changes (this tab or another tab).
export function subscribeLocalWidgets(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === DISABLED_KEY) cb();
  };
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}
