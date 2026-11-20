"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { en, type Messages } from "./messages/en";
import { fi } from "./messages/fi";
import { sv } from "./messages/sv";
import { de } from "./messages/de";

export type LangId = "en" | "fi" | "sv" | "de";

export const LANGUAGES: { id: LangId; name: string; short: string }[] = [
  { id: "fi", name: "Suomi", short: "FI" },
  { id: "sv", name: "Svenska", short: "SV" },
  { id: "en", name: "English", short: "EN" },
  { id: "de", name: "Deutsch", short: "DE" },
];

const DICTS: Record<LangId, Messages> = { en, fi, sv, de };

export const LANG_STORAGE_KEY = "wbpl-lang";
export const DEFAULT_LANG: LangId = "en";
const EVENT = "wbpl-lang-change";

function isLang(v: string | null | undefined): v is LangId {
  return v === "en" || v === "fi" || v === "sv" || v === "de";
}

function readStored(): LangId {
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(v)) return v;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_LANG;
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// Cache so getSnapshot returns a stable value between events.
let current: LangId | null = null;
function getSnapshot(): LangId {
  if (current === null) current = readStored();
  return current;
}
if (typeof window !== "undefined") {
  window.addEventListener("storage", () => {
    current = readStored();
  });
}

function getServerSnapshot(): LangId {
  return DEFAULT_LANG;
}

export function useI18n() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((l: LangId) => {
    current = l;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      /* still applies for the session */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { lang, setLang, t: DICTS[lang] };
}

/** Keeps <html lang> and <title> in sync with the active language. */
export function LangSync() {
  const { lang, t } = useI18n();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [lang, t]);
  return null;
}
