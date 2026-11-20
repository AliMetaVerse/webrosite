"use client";

import { SectionHeading } from "../ui";
import { useI18n } from "@/lib/i18n";

export function Customers() {
  const { t } = useI18n();
  return (
    <section id="customers" className="bg-surface py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.customers.eyebrow}
          title={t.customers.title}
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {t.customers.testimonials.map((c) => (
            <figure key={c.name} className="surface-card flex flex-col p-7">
              <div className="flex gap-1 text-brand-text" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 20.4l1.5-6.8L2.2 9l6.9-.7L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-base leading-relaxed text-fg">
                “{c.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-panel text-sm font-semibold text-brand-text ring-1 ring-inset ring-line">
                  {c.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-fg">
                    {c.name}
                  </span>
                  <span className="block text-sm text-faint">{c.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
