// Two sides of the same planet. <html data-theme> is the single source of
// truth; CSS does all the re-skinning (see globals.css), so no component has to
// re-render when the side changes.
export type ThemeId = "night" | "day";

export const THEME_STORAGE_KEY = "wbpl-design-theme";
export const DEFAULT_THEME: ThemeId = "night";

/** Runs before paint (injected in <head>) so the page never flashes the wrong
 *  side. Values saved by the previous three-theme design are mapped across:
 *  the two light ones become "day". Self-contained string, no external
 *  references. */
export const themeBootScript = `(function(){var t='${DEFAULT_THEME}';try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');if(s==='day'||s==='editorial'||s==='swiss'){t='day';}}catch(e){}document.documentElement.dataset.theme=t;})();`;
