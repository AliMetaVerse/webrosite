"use client";

import { useEffect, useRef, useState } from "react";
import type { Widget } from "@/lib/widgets";
import {
  areWidgetsDisabled,
  loadLocalWidgets,
  setWidgetsDisabled,
  subscribeLocalWidgets,
} from "@/lib/widgets-client";

// Body-level nodes that belong to the site or the framework, never to a snippet.
const NOT_SNIPPET = "[data-wbpl-settings], nextjs-portal, next-route-announcer";

// Spacing is pure styling on the survey <iframe> (it is cross-origin, so its
// inner document can't be styled). `sides` is [top, right, bottom, left] in px.
function styleFrame(frame: HTMLIFrameElement, sides: number[]) {
  const px = (list: number[]) => list.map((n) => `${n}px`).join(" ");

  // Start from the snippet's own inline style each time, so an earlier spacing
  // value never lingers.
  if (frame.dataset.wbplStyle === undefined) {
    frame.dataset.wbplStyle = frame.getAttribute("style") ?? "";
  }
  frame.style.cssText = frame.dataset.wbplStyle;
  if (!sides.some(Boolean)) return;

  // Positive values pad the frame.
  // Everything is set !important: a snippet's stylesheet may pin these itself.
  const set = (prop: string, value: string) =>
    frame.style.setProperty(prop, value, "important");
  set("box-sizing", "border-box");
  set("padding", px(sides.map((n) => Math.max(n, 0))));

  // Negative values trim the survey's own edge: a negative margin pulls the
  // frame outward on that side and clip-path hides the part that sticks out,
  // so it works whether or not the snippet's container clips.
  const crop = sides.map((n) => Math.max(-n, 0));
  if (crop.some(Boolean)) {
    set("margin", px(crop.map((n) => -n)));
    set("clip-path", `inset(${px(crop)})`);
    // A width:100% frame doesn't grow into its negative side margins on its
    // own, so widen it by what was pulled out.
    if (crop[1] || crop[3]) {
      set("width", `calc(100% + ${crop[1] + crop[3]}px)`);
      set("max-width", "none");
    }
  }
}

// Survey popup snippets ship with English chrome around the survey: a heading,
// plus accessible names on the dialog, the frame and the close button. On a
// translated page those are swapped for the page's language. Only the stock
// English wording is replaced, so a custom heading typed into a snippet is left
// alone. It matches on the wording rather than on class names, because snippets
// differ and many build their popup from a script.
const STOCK_TITLE = "share your feedback";
const STOCK_CLOSE = "close survey";
const LABEL_ATTRS = ["aria-label", "title", "alt"];

function localizeSnippet(node: Node, title: string, closeLabel: string) {
  const translate = (value: string | null) => {
    const stock = value?.trim().toLowerCase();
    if (stock === STOCK_TITLE) return title;
    if (stock === STOCK_CLOSE) return closeLabel;
    return null;
  };
  const fixText = (text: Node) => {
    const next = translate(text.nodeValue);
    if (next && text.nodeValue !== next) text.nodeValue = next;
  };
  const fixAttrs = (el: Element) => {
    for (const attr of LABEL_ATTRS) {
      const next = translate(el.getAttribute(attr));
      if (next) el.setAttribute(attr, next);
    }
  };

  if (node.nodeType === Node.TEXT_NODE) return fixText(node);
  if (!(node instanceof Element)) return;
  fixAttrs(node);
  node.querySelectorAll("[aria-label], [title], [alt]").forEach(fixAttrs);
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const parent = walker.currentNode.parentElement;
    if (parent && /^(SCRIPT|STYLE|TEXTAREA)$/.test(parent.tagName)) continue;
    fixText(walker.currentNode);
  }
}

// Injects the selected snippet's raw HTML + scripts into the page.
//
// The `widgets` prop is the build-time config (data/widgets.json). A
// browser-local override saved from the settings panel takes precedence for
// live testing, and we re-render whenever that override changes.
//
// Why not dangerouslySetInnerHTML? Browsers do NOT execute <script> tags that
// arrive via innerHTML. Third-party survey/chat embeds rely on their scripts
// running, so we append a wrapper and then replace every <script> inside it with
// a freshly-created one, which the browser does execute.
export function WidgetInjector({
  widgets,
  title,
  closeLabel,
}: {
  widgets: Widget[];
  // The popup heading and close-button label in the page's language.
  title: string;
  closeLabel: string;
}) {
  const [active, setActive] = useState<Widget[]>(widgets);
  const [disabled, setDisabled] = useState(false);
  // Every survey frame the live snippet has produced, and the current spacing
  // (kept in a ref so frames that appear later pick it up).
  const framesRef = useRef(new Set<HTMLIFrameElement>());
  const sidesRef = useRef([0, 0, 0, 0]);

  // Prefer the local override (if any), and stay in sync with live saves.
  useEffect(() => {
    // URL escape hatch. A snippet whose stylesheet repaints the site can leave
    // the footer reset unreadable, so ?embeds=off turns safe mode on before
    // anything is injected (and ?embeds=on turns it back off).
    const flag = new URLSearchParams(window.location.search).get("embeds");
    if (flag === "off") setWidgetsDisabled(true);
    else if (flag === "on") setWidgetsDisabled(false);

    const sync = () => {
      setActive(loadLocalWidgets() ?? widgets);
      setDisabled(areWidgetsDisabled());
    };
    sync();
    return subscribeLocalWidgets(sync);
  }, [widgets]);

  // Only one display type is live at a time (see widget-slots.ts). The effects
  // below depend on its individual fields rather than the object, so dragging a
  // spacing slider restyles the frame in place instead of reloading the survey.
  const live = disabled
    ? undefined
    : active.find((x) => x.enabled && x.code.trim());
  const id = live?.id;
  const code = live?.code;
  const scroll = live?.scroll ?? true;
  const top = live?.padding.top ?? 0;
  const right = live?.padding.right ?? 0;
  const bottom = live?.padding.bottom ?? 0;
  const left = live?.padding.left ?? 0;

  // (Re)inject when the snippet itself changes. Switching type, new code, or
  // the scrollbar setting all need a fresh frame; the cleanup removes the
  // previous snippet first so only the latest one is ever on the page.
  useEffect(() => {
    if (!id || !code) return;

    const frames = framesRef.current;
    const wrapper = document.createElement("div");
    wrapper.dataset.widgetId = id;
    wrapper.innerHTML = code;
    localizeSnippet(wrapper, title, closeLabel);
    // Hides scrollbars on the snippet's own containers too (see globals.css);
    // the bar is not always the frame's.
    if (!scroll) wrapper.classList.add("wbpl-no-scrollbar");

    // `late` = the frame was created by the snippet's script and is already in
    // the document, as opposed to sitting in the not-yet-attached markup.
    const adopt = (frame: HTMLIFrameElement, late: boolean) => {
      if (frames.has(frame)) return;
      frames.add(frame);
      if (!scroll) {
        frame.setAttribute("scrolling", "no");
        frame.style.setProperty("overflow", "hidden", "important");
        // `scrolling` is only read when the frame loads, so restart a load
        // that has already begun.
        const src = frame.getAttribute("src");
        if (late && src) frame.setAttribute("src", src);
      }
      styleFrame(frame, sidesRef.current);
    };
    wrapper.querySelectorAll("iframe").forEach((f) => adopt(f, false));

    // Many embeds are a bare <script> that builds its popup and <iframe>
    // itself, often straight on <body> and sometimes after a delay. Watch for
    // those so the settings reach them too, and remember what the snippet
    // added outside the wrapper so it can be removed with it.
    const extras: HTMLElement[] = [];
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of Array.from(record.addedNodes)) {
          // Text a script writes into the popup after it is on the page.
          if (node.nodeType === Node.TEXT_NODE) {
            const host = node.parentElement;
            if (host && !host.closest(NOT_SNIPPET)) {
              localizeSnippet(node, title, closeLabel);
            }
            continue;
          }
          if (!(node instanceof HTMLElement) || node === wrapper) continue;
          if (node.matches(NOT_SNIPPET) || node.closest(NOT_SNIPPET)) continue;
          localizeSnippet(node, title, closeLabel);
          if (record.target === document.body && node.tagName !== "SCRIPT") {
            extras.push(node);
            if (!scroll) node.classList.add("wbpl-no-scrollbar");
          }
          if (node instanceof HTMLIFrameElement) adopt(node, true);
          else node.querySelectorAll("iframe").forEach((f) => adopt(f, true));
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Embeds often render inside a shadow root to isolate their CSS, and a
    // document-level observer cannot see in there (nor can a closed root be
    // reached afterwards). So while the snippet is live, catch every shadow
    // root as it is created and watch it the same way.
    const attachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) {
      const root = attachShadow.call(this, init);
      if (!this.closest(NOT_SNIPPET)) {
        if (!scroll) {
          // An adopted sheet, not a <style> child: the snippet usually fills
          // the root with innerHTML next, which would wipe a child.
          const sheet = new CSSStyleSheet();
          sheet.replaceSync(
            "*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}",
          );
          root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
        }
        observer.observe(root, { childList: true, subtree: true });
      }
      return root;
    };

    // Popups position themselves, so they can sit at the end of <body>. An
    // embedded survey is inline content: it goes at the end of the page's
    // <main>, above the footer, inside the site's content width.
    const main = id === "embedded" ? document.querySelector("main") : null;
    if (main) wrapper.classList.add("mx-auto", "w-full", "max-w-5xl", "px-6", "py-16");
    (main ?? document.body).appendChild(wrapper);

    // Re-create scripts so they actually run (top-level and nested).
    wrapper.querySelectorAll("script").forEach((old) => {
      const script = document.createElement("script");
      for (const attr of Array.from(old.attributes)) {
        script.setAttribute(attr.name, attr.value);
      }
      script.text = old.textContent ?? "";
      old.replaceWith(script);
    });

    return () => {
      observer.disconnect();
      Element.prototype.attachShadow = attachShadow;
      wrapper.remove();
      extras.forEach((el) => el.remove());
      frames.clear();
    };
  }, [id, code, scroll, title, closeLabel]);

  // Spacing is applied in place, so dragging a slider never reloads the survey.
  // Runs after the injection effect above, and again on every slider change.
  useEffect(() => {
    sidesRef.current = [top, right, bottom, left];
    framesRef.current.forEach((frame) => styleFrame(frame, sidesRef.current));
  }, [id, code, scroll, top, right, bottom, left]);

  return null;
}
