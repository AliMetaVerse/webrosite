"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { LinkedInIcon } from "./icons";
import { EmbedReset } from "./embed-reset";
import { useI18n } from "@/lib/i18n";



export function Footer() {
  const { t } = useI18n();
  const { columns, badges } = t.footer;
  return (
    <footer id="contact" className="border-t border-line bg-panel">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {t.footer.about}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span
                  key={b}
                  className="rounded-btn bg-card px-3 py-1 text-xs font-medium text-muted ring-1 ring-inset ring-line"
                >
                  {b}
                </span>
              ))}
            </div>
            <Link
              href="#"
              aria-label={t.footer.linkedin}
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-card text-faint ring-1 ring-inset ring-line transition-colors hover:text-brand-text"
            >
              <LinkedInIcon className="text-xl" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-fg">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-sm text-muted transition-colors hover:text-brand-text"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-faint sm:flex-row">
          <p>© 2026 Webropol</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="#" className="hover:text-brand-text">
              {t.footer.accessibility}
            </Link>
            <Link href="#" className="hover:text-brand-text">
              {t.footer.privacy}
            </Link>
            <Link href="#login" className="hover:text-brand-text">
              {t.footer.login}
            </Link>
          </div>
        </div>

        {/* Escape hatch for embed snippets that repaint the site's styling. */}
        <EmbedReset />
      </div>
    </footer>
  );
}
