import type { LangId } from "../languages";
import { en, type Messages } from "./en";
import { fi } from "./fi";
import { sv } from "./sv";
import { de } from "./de";

// Server-side only: pages are rendered per language at build time, so the
// dictionaries never ship to the browser. Client components get the handful of
// strings they need as props.
const DICTS: Record<LangId, Messages> = { en, fi, sv, de };

export function getMessages(lang: LangId): Messages {
  return DICTS[lang];
}

export type { Messages };
