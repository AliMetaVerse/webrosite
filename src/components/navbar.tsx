"use client";

import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { Button } from "./ui";
import { CloseIcon, GlobeIcon, MenuIcon } from "./icons";
import { WidgetSettings } from "./widget-settings";
import { ThemeToggle } from "./theme-toggle";
import {
  LANGUAGES,
  LANG_STORAGE_KEY,
  langPath,
  type LangId,
} from "@/lib/languages";
import type { Messages } from "@/lib/messages/en";
import type { Widget } from "@/lib/widgets";

// Remember an explicit language choice so the English home page can forward a
// returning visitor (see langBootScript). The link itself does the navigating.
function rememberLang(id: LangId) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, id);
  } catch {
    /* storage unavailable — the link still works */
  }
}

/**
 * Floating navigation capsule. This is the only interactive island in the
 * header: the page content around it is static HTML. It gets just the strings
 * it needs as props, so no dictionary ships to the browser.
 */
export function Navbar({
  lang,
  nav,
  themeLabel,
  initialWidgets = [],
}: {
  lang: LangId;
  nav: Messages["nav"];
  themeLabel: string;
  initialWidgets?: Widget[];
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="nav-capsule pointer-events-auto relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full pl-5 pr-2">
        <a href={langPath(lang)} aria-label={nav.home} className="shrink-0">
          <Logo />
        </a>

        <div className="hidden items-center lg:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-btn px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-0.5">
          <div className="group relative hidden lg:block">
            <button
              type="button"
              aria-label={nav.language}
              aria-haspopup="true"
              className="inline-flex items-center gap-1.5 rounded-btn px-2.5 py-2 font-mono text-xs font-medium tracking-wider text-muted transition-colors hover:bg-panel hover:text-fg"
            >
              <GlobeIcon className="text-base" />
              {lang.toUpperCase()}
            </button>
            <div className="invisible absolute right-0 top-full w-40 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-line bg-card p-1.5 shadow-[var(--shadow)]">
                {LANGUAGES.map((l) => (
                  <a
                    key={l.id}
                    href={langPath(l.id)}
                    hrefLang={l.id}
                    lang={l.id}
                    onClick={() => rememberLang(l.id)}
                    aria-current={l.id === lang ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2 text-sm transition-colors hover:bg-panel hover:text-signal ${
                      l.id === lang ? "font-semibold text-fg" : "text-muted"
                    }`}
                  >
                    {l.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <ThemeToggle label={themeLabel} />
          <WidgetSettings initialWidgets={initialWidgets} />

          <a
            href="#login"
            className="hidden px-3 text-sm font-semibold text-fg transition-colors hover:text-signal lg:block"
          >
            {nav.login}
          </a>
          <span className="hidden sm:block">
            <Button href="#contact">{nav.demo}</Button>
          </span>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-btn p-2 text-fg lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? nav.closeMenu : nav.openMenu}
            aria-expanded={open}
          >
            {open ? (
              <CloseIcon className="text-2xl" />
            ) : (
              <MenuIcon className="text-2xl" />
            )}
          </button>
        </div>

        {/* Mobile sheet — only in the DOM while open. */}
        {open ? (
          <div className="sheet-in absolute inset-x-0 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-line bg-card p-5 shadow-[var(--shadow)] lg:hidden">
            <div className="flex flex-col">
              {nav.links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-line py-3.5 font-display text-2xl font-semibold text-fg"
                >
                  <span className="font-mono text-xs font-normal text-faint">
                    0{i + 1}
                  </span>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <a
                  key={l.id}
                  href={langPath(l.id)}
                  hrefLang={l.id}
                  lang={l.id}
                  onClick={() => rememberLang(l.id)}
                  aria-current={l.id === lang ? "page" : undefined}
                  className={`rounded-btn border px-3 py-1.5 text-sm ${
                    l.id === lang
                      ? "border-signal font-semibold text-fg"
                      : "border-line text-muted"
                  }`}
                >
                  {l.name}
                </a>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button href="#contact" onClick={() => setOpen(false)}>
                {nav.demo}
              </Button>
              <Button
                variant="secondary"
                href="#login"
                onClick={() => setOpen(false)}
              >
                {nav.login}
              </Button>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
