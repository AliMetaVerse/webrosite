import type { CSSProperties } from "react";
import { SectionHeading, Button } from "../ui";
import {
  ArrowRightIcon,
  ChartIcon,
  HeartIcon,
  PulseIcon,
  SurveyIcon,
  UsersIcon,
} from "../icons";
import type { Messages } from "@/lib/messages/en";

// Employee experience is the warm world, customer experience the teal one —
// the same pairing as the CX / EX bands in the hero.
const worlds = [
  { Icon: UsersIcon, color: "var(--ember)" },
  { Icon: HeartIcon, color: "var(--signal)" },
];
const moduleIcons = [SurveyIcon, ChartIcon, PulseIcon];

export function Solutions({ t }: { t: Messages }) {
  return (
    <section id="solutions" className="bg-panel py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow={t.solutions.eyebrow}
          title={t.solutions.title}
          intro={t.solutions.intro}
        />

        <div className="stagger mt-16 grid gap-6 lg:grid-cols-2">
          {t.solutions.items.map((s, i) => {
            const { Icon, color } = worlds[i];
            return (
              <article
                key={i}
                className="reveal panel-card lift overflow-hidden p-8 lg:p-10"
                style={{ "--c": color } as CSSProperties}
              >
                <div
                  className="limb -right-24 -top-56 h-96 w-96 rotate-180"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p
                    className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]"
                    style={{ color }}
                  >
                    <Icon className="text-lg" />
                    {s.tag}
                  </p>
                  <h3 className="mt-16 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                    {s.body}
                  </p>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-btn border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Button href="#contact" variant="ghost" className="mt-8 px-0">
                    {t.solutions.learnMore}
                    <ArrowRightIcon className="text-base" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Platform modules as three stops along one flight path. */}
        <ol
          id="platform"
          className="stagger mt-20 grid gap-10 border-t border-line-strong sm:grid-cols-3 sm:gap-8"
        >
          {t.solutions.modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <li key={i} className="stop reveal relative pt-8">
                <span
                  className="stop-dot absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-signal"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-3">
                  <Icon className="text-2xl text-signal" />
                  <span className="font-mono text-xs text-faint">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-fg">
                  {m.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {m.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
