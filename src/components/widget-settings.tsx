"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Widget } from "@/lib/widgets";
import {
  clearLocalWidgets,
  loadLocalWidgets,
  saveLocalWidgets,
} from "@/lib/widgets-client";
import {
  DISPLAY_LABELS,
  DISPLAY_TYPES,
  MAX_PADDING,
  PADDING_SIDES,
  type DisplayType,
} from "@/lib/widget-slots";
import {
  CloseIcon,
  CornerIcon,
  EmbedIcon,
  GearIcon,
  PopoverIcon,
  TrashIcon,
} from "./icons";

const TYPE_META: Record<DisplayType, { hint: string; Icon: typeof GearIcon }> =
  {
    popover: { hint: "Opens centred on load", Icon: PopoverIcon },
    corner: { hint: "Slides in on load", Icon: CornerIcon },
    embedded: { hint: "Inline iframe on your page", Icon: EmbedIcon },
  };

const NO_PADDING = { top: 0, right: 0, bottom: 0, left: 0 };

// Miniature page mock-up showing where each display type appears.
function Thumb({ type }: { type: DisplayType }) {
  return (
    <span
      aria-hidden="true"
      className="relative block h-16 overflow-hidden rounded-lg bg-ink-100/70 p-2.5"
    >
      <span className="block h-1 w-3/5 rounded-full bg-ink-300" />
      <span className="mt-1.5 block h-1 w-2/5 rounded-full bg-ink-200" />
      {type === "popover" ? (
        <span className="absolute left-1/2 top-1/2 h-7 w-2/5 -translate-x-1/2 -translate-y-1/3 rounded bg-teal-500 shadow-md" />
      ) : null}
      {type === "corner" ? (
        <span className="absolute bottom-2 right-2 h-5 w-1/3 rounded bg-teal-500 shadow-sm" />
      ) : null}
      {type === "embedded" ? (
        <span className="mt-2 block h-5 rounded border border-dashed border-teal-600 bg-teal-500/40" />
      ) : null}
    </span>
  );
}

export function WidgetSettings({
  initialWidgets,
}: {
  initialWidgets: Widget[];
}) {
  const [open, setOpen] = useState(false);
  const [widgets, setWidgets] = useState<Widget[]>(initialWidgets);
  const [notice, setNotice] = useState<string | null>(null);
  const [usingLocal, setUsingLocal] = useState(false);

  // The one live display type. Nothing enabled yet → start on the first.
  const selected: DisplayType =
    (widgets.find((w) => w.enabled)?.id as DisplayType | undefined) ??
    DISPLAY_TYPES[0];
  const current = widgets.find((w) => w.id === selected);
  const padding = current?.padding ?? NO_PADDING;

  // Radio behaviour: enabling one type switches the other two off.
  function withSelection(list: Widget[], type: DisplayType): Widget[] {
    return list.map((w) => ({ ...w, enabled: w.id === type }));
  }

  // Typed (as opposed to pasted) code that hasn't gone live yet.
  const codeDirty = useRef(false);

  // Changes go live straight away: they are written to this browser's local
  // override, which the injector on the page is subscribed to. `live: false`
  // is for half-typed code, which must not be injected (and run) per keystroke.
  function apply(next: Widget[], live = true) {
    setWidgets(next);
    if (!live) return;
    codeDirty.current = false;
    saveLocalWidgets(next);
    setUsingLocal(true);
  }

  // Edits always apply to the selected type's slot.
  function patch(change: Partial<Widget>, live = true) {
    apply(
      withSelection(widgets, selected).map((w) =>
        w.id === selected ? { ...w, ...change } : w,
      ),
      live,
    );
  }

  // Load the browser-local override if one exists, otherwise the build-time
  // config, each time the panel opens.
  function openPanel() {
    const local = loadLocalWidgets();
    setWidgets(local ?? initialWidgets);
    setUsingLocal(local != null);
    setNotice(null);
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function configJson(): string {
    return JSON.stringify(
      widgets.map((w) => ({
        id: w.id,
        name: w.name,
        code: w.code,
        enabled: w.id === selected,
        scroll: w.scroll,
        padding: w.padding,
      })),
      null,
      2,
    );
  }

  // Persist edits to this browser only (localStorage). The popups update live
  // for testing — no commit or rebuild needed. Other visitors are unaffected.
  function onSaveLive() {
    // `selected` falls back to the first type when nothing is enabled yet, so
    // pin it before saving.
    const next = withSelection(widgets, selected);
    setWidgets(next);
    saveLocalWidgets(next);
    setUsingLocal(true);
    setNotice(
      "Saved in this browser — popups update live. Use Copy config JSON to publish for everyone.",
    );
  }

  // Drop the local override and revert to the published data/widgets.json.
  function onReset() {
    clearLocalWidgets();
    setWidgets(initialWidgets);
    setUsingLocal(false);
    setNotice("Reverted to the published config (data/widgets.json).");
  }

  // This site is statically hosted (GitHub Pages), so there is no server to
  // persist edits for everyone. Copy the config as JSON for the admin to commit
  // to data/widgets.json — pushing it rebuilds and publishes for every visitor.
  async function onCopyConfig() {
    setNotice(null);
    try {
      await navigator.clipboard.writeText(configJson());
      setNotice(
        "Copied. Commit it to data/widgets.json and push to publish for all visitors.",
      );
    } catch {
      setNotice(
        "Copy failed — manually move your snippets into data/widgets.json and push to publish.",
      );
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openPanel}
        aria-label="Popup & embed settings"
        title="Popup & embed settings"
        className="inline-flex items-center justify-center rounded-btn p-2 text-muted transition-colors hover:bg-panel hover:text-fg"
      >
        <GearIcon className="text-base" />
      </button>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[2147483600] flex items-start justify-center overflow-y-auto bg-ink-900/40 p-4 backdrop-blur-sm sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label="Popup & embed settings"
              // Tells WidgetInjector this body-level node is ours, not
              // something the snippet created.
              data-wbpl-settings=""
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
            >
              <div className="my-auto w-full max-w-2xl rounded-3xl border border-ink-100 bg-white shadow-2xl">
                <div className="flex items-center justify-between gap-4 border-b border-ink-100 px-6 py-4">
                  <div>
                    <h2 className="text-lg font-semibold text-ink-900">
                      Popup &amp; embed code
                    </h2>
                    <p className="text-sm text-ink-500">
                      Pick how the survey appears and paste its code. Changes
                      apply live in this browser; copy the config to publish
                      for everyone.
                    </p>
                    <p className="mt-1 text-xs text-ink-400">
                      A snippet&apos;s own CSS can override this site&apos;s
                      styling. If the page looks wrong, use{" "}
                      <strong>Reset embeds</strong> in the footer — or open{" "}
                      <code>?embeds=off</code>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close settings"
                    className="rounded-full p-2 text-ink-500 hover:bg-ink-50 hover:text-ink-900"
                  >
                    <CloseIcon className="text-xl" />
                  </button>
                </div>

                <div className="max-h-[60vh] space-y-4 overflow-y-auto px-6 py-5">
                  <fieldset>
                    <legend className="text-sm font-medium text-ink-700">
                      Display type
                    </legend>
                    <div className="mt-2 grid gap-3 sm:grid-cols-3">
                      {DISPLAY_TYPES.map((type) => {
                        const { hint, Icon } = TYPE_META[type];
                        const checked = type === selected;
                        const hasCode = !!widgets
                          .find((w) => w.id === type)
                          ?.code.trim();
                        return (
                          <label
                            key={type}
                            className={`relative block cursor-pointer rounded-2xl border p-3 transition-all has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-600 ${
                              checked
                                ? "border-teal-500 bg-teal-50 shadow-sm ring-1 ring-teal-500"
                                : "border-ink-200 bg-white hover:border-ink-300 hover:bg-ink-50/60"
                            }`}
                          >
                            <input
                              type="radio"
                              name="widget-display-type"
                              value={type}
                              checked={checked}
                              onChange={() =>
                                apply(withSelection(widgets, type))
                              }
                              className="sr-only"
                            />
                            <Thumb type={type} />
                            <span className="mt-3 flex items-start gap-2">
                              <Icon
                                className={`mt-0.5 text-base ${checked ? "text-teal-700" : "text-ink-500"}`}
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold text-ink-900">
                                  {DISPLAY_LABELS[type]}
                                </span>
                                <span className="block text-xs text-ink-500">
                                  {hint}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border bg-white ${
                                  checked ? "border-teal-600" : "border-ink-300"
                                }`}
                              >
                                {checked ? (
                                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                                ) : null}
                              </span>
                            </span>
                            <span
                              className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                hasCode
                                  ? "bg-teal-100 text-teal-800"
                                  : "bg-ink-100 text-ink-500"
                              }`}
                            >
                              {hasCode ? "Code added" : "No code yet"}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="rounded-2xl border border-ink-100 bg-ink-50/40 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <label
                        htmlFor="widget-code"
                        className="text-sm font-medium text-ink-700"
                      >
                        {DISPLAY_LABELS[selected]} code
                      </label>
                      <button
                        type="button"
                        onClick={() => patch({ code: "" })}
                        disabled={!current?.code}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-ink-500 hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-40"
                      >
                        <TrashIcon className="text-sm" /> Clear
                      </button>
                    </div>
                    <textarea
                      id="widget-code"
                      value={current?.code ?? ""}
                      onChange={(e) => {
                        codeDirty.current = true;
                        patch({ code: e.target.value }, false);
                      }}
                      // Typed edits go live once you leave the box.
                      onBlur={() => {
                        if (codeDirty.current) apply(widgets);
                      }}
                      // A paste is a new snippet, not an insertion: it replaces
                      // whatever was there so old and new code never pile up.
                      onPaste={(e) => {
                        const text = e.clipboardData.getData("text");
                        if (!text) return;
                        e.preventDefault();
                        patch({ code: text });
                      }}
                      placeholder="<script src='...'></script> or full HTML embed"
                      spellCheck={false}
                      rows={7}
                      className="mt-3 w-full resize-y rounded-xl border border-ink-200 bg-white px-3 py-2 font-mono text-xs leading-relaxed text-ink-900 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                    />
                    <p className="mt-2 text-xs text-ink-400">
                      Pasting replaces the existing code. Typed edits apply when
                      you leave the box. Only the selected type is shown on the
                      site.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-ink-100 bg-ink-50/40 p-4">
                    <label className="flex cursor-pointer items-center justify-between gap-4">
                      <span>
                        <span className="block text-sm font-medium text-ink-700">
                          Show scrollbar
                        </span>
                        <span className="block text-xs text-ink-500">
                          Turn off to hide the survey frame&apos;s scrollbar.
                        </span>
                      </span>
                      <input
                        type="checkbox"
                        role="switch"
                        checked={current?.scroll ?? true}
                        onChange={(e) => patch({ scroll: e.target.checked })}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className="relative h-6 w-11 shrink-0 rounded-full bg-ink-300 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-teal-600 peer-checked:after:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-600"
                      />
                    </label>

                    <div className="mt-4 border-t border-ink-100 pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-ink-700">
                          Spacing around the survey
                        </span>
                        <button
                          type="button"
                          onClick={() => patch({ padding: NO_PADDING })}
                          disabled={PADDING_SIDES.every((s) => !padding[s])}
                          className="rounded-lg px-2 py-1 text-xs font-medium text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:pointer-events-none disabled:opacity-40"
                        >
                          Reset
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-ink-500">
                        Positive adds padding; negative trims that edge of the
                        survey.
                      </p>
                      <div className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                        {PADDING_SIDES.map((side) => (
                          <label
                            key={side}
                            className="flex items-center gap-3 text-sm text-ink-600"
                          >
                            <span className="w-14 shrink-0 capitalize">
                              {side}
                            </span>
                            <input
                              type="range"
                              min={-MAX_PADDING}
                              max={MAX_PADDING}
                              step={1}
                              value={padding[side]}
                              onChange={(e) =>
                                patch({
                                  padding: {
                                    ...padding,
                                    [side]: Number(e.target.value),
                                  },
                                })
                              }
                              className="h-1.5 min-w-0 flex-1 cursor-pointer accent-teal-600"
                            />
                            <span className="w-14 shrink-0 text-right font-mono text-xs tabular-nums text-ink-500">
                              {padding[side]} px
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-ink-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                  {notice ? (
                    <span className="text-sm text-ink-600">{notice}</span>
                  ) : usingLocal ? (
                    <span className="text-sm text-ink-400">
                      Testing a browser-local override — not yet published.
                    </span>
                  ) : (
                    <span className="text-sm text-ink-400">
                      Changes apply live here; publish via{" "}
                      <code>data/widgets.json</code>.
                    </span>
                  )}
                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                    {usingLocal ? (
                      <button
                        type="button"
                        onClick={onReset}
                        className="rounded-full px-3 py-2 text-sm font-medium text-ink-500 hover:bg-ink-50"
                      >
                        Reset to published
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={onCopyConfig}
                      className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50"
                    >
                      Copy config JSON
                    </button>
                    <button
                      type="button"
                      onClick={onSaveLive}
                      className="rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
