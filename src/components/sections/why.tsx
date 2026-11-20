"use client";

import { SectionHeading } from "../ui";
import { useI18n } from "@/lib/i18n";
import {
  AccessibilityIcon,
  HandshakeIcon,
  ShieldIcon,
  SparklesIcon,
  TagIcon,
} from "../icons";

const icons = [
  SparklesIcon,
  ShieldIcon,
  AccessibilityIcon,
  HandshakeIcon,
  TagIcon,
];

export function Why() {
  const { t } = useI18n();
  return (
    <section id="why" className="bg-surface py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.why.eyebrow}
          title={t.why.title}
          intro={t.why.intro}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.features.map((f, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="group surface-card card-lift p-7 hover:border-line-strong"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-card bg-panel text-brand-text ring-1 ring-inset ring-line">
                  <Icon className="text-2xl" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-fg">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.body}
                </p>
              </div>
            );
          })}

          <div className="brand-surface relative flex flex-col justify-center overflow-hidden rounded-card p-7">
            <div
              className="deco absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
              aria-hidden
            />
            <h3 className="text-xl font-semibold">{t.why.impactTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              {t.why.impactBody}
            </p>
            <p className="mt-4 text-2xl font-semibold">EX ❤️ CX</p>
          </div>
        </div>
      </div>
    </section>
  );
}
