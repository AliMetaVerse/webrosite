"use client";

import { useEffect, useState } from "react";
import {
  areWidgetsDisabled,
  hasLocalWidgets,
  resetWidgetOverrides,
  setWidgetsDisabled,
  subscribeLocalWidgets,
} from "@/lib/widgets-client";

/**
 * Footer escape hatch for the popup / embed snippets.
 *
 * Snippets are injected as raw HTML, so a third-party embed's stylesheet lands
 * in the page *unlayered* and outranks every Tailwind utility — enough to
 * repaint the header, the logo and the body text. These controls undo that
 * without devtools:
 *
 *   Reset embeds  — drops this browser's saved snippets, back to the published
 *                   data/widgets.json.
 *   Safe mode     — injects nothing at all, even the published snippets.
 *
 * Both reload the page: removing the wrapper element cannot undo a stylesheet
 * or global that a snippet's own script already appended to the document.
 */
export function EmbedReset() {
  // null until mounted — the answer lives in localStorage, so rendering it on
  // the server would guarantee a hydration mismatch.
  const [state, setState] = useState<{
    local: boolean;
    disabled: boolean;
  } | null>(null);

  useEffect(() => {
    const sync = () =>
      setState({ local: hasLocalWidgets(), disabled: areWidgetsDisabled() });
    sync();
    return subscribeLocalWidgets(sync);
  }, []);

  if (!state) return null;

  const { local, disabled } = state;

  function onReset() {
    resetWidgetOverrides();
    window.location.reload();
  }

  function onToggleSafeMode() {
    setWidgetsDisabled(!disabled);
    window.location.reload();
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 text-xs text-faint">
      <span className="text-faint">
        {disabled
          ? "Embeds off (safe mode)"
          : local
            ? "Embeds: testing local snippets"
            : "Embeds: published"}
      </span>

      {local || disabled ? (
        <button
          type="button"
          onClick={onReset}
          className="rounded-btn underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand-text"
        >
          Reset embeds
        </button>
      ) : null}

      <button
        type="button"
        onClick={onToggleSafeMode}
        className="rounded-btn underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand-text"
      >
        {disabled ? "Turn embeds back on" : "Turn embeds off"}
      </button>
    </div>
  );
}
