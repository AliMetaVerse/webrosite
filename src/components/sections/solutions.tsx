"use client";

import { SectionHeading, Button, ArrowRightIcon } from "../ui";
import { useI18n } from "@/lib/i18n";
import {
  ChartIcon,
  HeartIcon,
  PulseIcon,
  SurveyIcon,
  UsersIcon,
} from "../icons";

const solutionIcons = [UsersIcon, HeartIcon];
const moduleIcons = [SurveyIcon, ChartIcon, PulseIcon];

export function Solutions() {
  const { t } = useI18n();
  return (
    <section id="solutions" className="bg-panel py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.solutions.eyebrow}
          title={t.solutions.title}
          intro={t.solutions.intro}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {t.solutions.items.map((s, i) => {
            const Icon = solutionIcons[i];
            return (
              <div
                key={i}
                className="group surface-card card-lift overflow-hidden p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-card bg-brand text-brand-ink shadow-soft">
                    <Icon className="text-[1.75rem]" />
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-wide text-faint">
                    {s.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-fg">
                  {s.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {s.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-btn bg-panel px-3 py-1.5 text-sm font-medium text-muted ring-1 ring-inset ring-line"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <Button
                  href="#contact"
                  variant="ghost"
                  className="mt-7 -ml-3 px-3"
                >
                  {t.solutions.learnMore}
                  <ArrowRightIcon className="text-base" />
                </Button>
              </div>
            );
          })}
        </div>

        <div id="platform" className="mt-6 grid gap-5 sm:grid-cols-3">
          {t.solutions.modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <div
                key={i}
                className="surface-card p-6 transition-colors hover:border-line-strong"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-card bg-panel text-brand-text ring-1 ring-inset ring-line">
                  <Icon className="text-xl" />
                </span>
                <h4 className="mt-4 text-base font-semibold text-fg">
                  {m.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {m.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
