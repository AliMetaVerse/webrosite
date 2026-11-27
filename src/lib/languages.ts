import { BASE_PATH } from "./base-path";

// Language constants only — no dictionaries. Client components import this
// file, so keeping the message objects out of it keeps them out of the bundle.

export const LANG_IDS = ["en", "fi", "sv", "de"] as const;
export type LangId = (typeof LANG_IDS)[number];

export const DEFAULT_LANG: LangId = "en";

// Display order of the language menu.
export const LANGUAGES: { id: LangId; name: string }[] = [
  { id: "fi", name: "Suomi" },
  { id: "sv", name: "Svenska" },
  { id: "en", name: "English" },
  { id: "de", name: "Deutsch" },
];

// The visitor's last explicit choice. Each language is its own static page;
// this only lets the English home page forward a returning visitor.
export const LANG_STORAGE_KEY = "wbpl-lang";

export function isLang(v: string | null | undefined): v is LangId {
  return (LANG_IDS as readonly string[]).includes(v ?? "");
}

// Full URL path of a language's home page, base path included. English lives
// at the root; the others at /fi/, /sv/, /de/.
export function langPath(lang: LangId): string {
  return lang === DEFAULT_LANG ? `${BASE_PATH}/` : `${BASE_PATH}/${lang}/`;
}

/** Runs in <head> of the English page only: forwards a visitor who previously
 *  picked another language to that language's page, keeping query and hash
 *  (so ?embeds=off survives). Self-contained string, no external references. */
export const langBootScript = `(function(){try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l==='fi'||l==='sv'||l==='de'){location.replace('${BASE_PATH}/'+l+'/'+location.search+location.hash);}}catch(e){}})();`;
