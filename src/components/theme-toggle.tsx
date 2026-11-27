"use client";

import { MoonIcon, SunIcon } from "./icons";
import { THEME_STORAGE_KEY, type ThemeId } from "./theme";

/**
 * Flips between the night side and the day side. Which icon shows is decided
 * in CSS from <html data-theme>, so this renders identically on the server and
 * the client and holds no state of its own.
 */
export function ThemeToggle({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  function toggle() {
    const root = document.documentElement;
    const next: ThemeId = root.dataset.theme === "day" ? "night" : "day";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable — the side still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center rounded-btn p-2 text-muted transition-colors hover:bg-panel hover:text-fg ${className}`}
    >
      <SunIcon className="theme-icon--night text-base" />
      <MoonIcon className="theme-icon--day text-base" />
    </button>
  );
}
