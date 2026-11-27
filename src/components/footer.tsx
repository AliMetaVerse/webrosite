import { Logo } from "./logo";
import { LinkedInIcon } from "./icons";
import { EmbedReset } from "./embed-reset";
import type { Messages } from "@/lib/messages/en";

export function Footer({ t }: { t: Messages }) {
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
            <ul className="mt-6 flex flex-wrap gap-2">
              {badges.map((b) => (
                <li
                  key={b}
                  className="rounded-btn border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  {b}
                </li>
              ))}
            </ul>
            <a
              href="#"
              aria-label={t.footer.linkedin}
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-signal hover:text-signal"
            >
              <LinkedInIcon className="text-lg" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-faint">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted transition-colors hover:text-signal"
                      >
                        {link}
                      </a>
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
            <a href="#" className="transition-colors hover:text-signal">
              {t.footer.accessibility}
            </a>
            <a href="#" className="transition-colors hover:text-signal">
              {t.footer.privacy}
            </a>
            <a href="#login" className="transition-colors hover:text-signal">
              {t.footer.login}
            </a>
          </div>
        </div>

        {/* Escape hatch for embed snippets that repaint the site's styling. */}
        <EmbedReset />
      </div>
    </footer>
  );
}
