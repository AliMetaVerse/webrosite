import { SectionHeading } from "../ui";
import {
  AccessibilityIcon,
  HeartIcon,
  KeyIcon,
  ShieldIcon,
  SparklesIcon,
  TagIcon,
} from "../icons";
import type { Messages } from "@/lib/messages/en";

const icons = [SparklesIcon, ShieldIcon, AccessibilityIcon, KeyIcon, TagIcon];

export function Why({ t }: { t: Messages }) {
  return (
    <section id="why" className="bg-surface py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow={t.why.eyebrow}
          title={t.why.title}
          intro={t.why.intro}
        />

        <div className="stagger mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.features.map((f, i) => {
            const Icon = icons[i];
            // The first feature (AI) leads the grid at double width.
            const lead = i === 0;
            return (
              <article
                key={i}
                className={`reveal panel-card lift flex flex-col p-7 ${
                  lead ? "sm:col-span-2 lg:p-9" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="icon-ring inline-flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-signal">
                    <Icon className="text-2xl" />
                  </span>
                  <span className="card-index font-mono text-xs">
                    0{i + 1}
                  </span>
                </div>
                <h3
                  className={`mt-8 font-display font-semibold tracking-tight text-fg ${
                    lead ? "text-3xl sm:text-4xl" : "text-xl"
                  }`}
                >
                  {f.title}
                </h3>
                <p
                  className={`mt-3 leading-relaxed text-muted ${
                    lead ? "max-w-xl text-lg" : "text-sm"
                  }`}
                >
                  {f.body}
                </p>
              </article>
            );
          })}

          {/* Built for impact: employee and customer experience as two orbits
              that share a centre. */}
          <article className="reveal panel-card flex flex-col items-center gap-8 overflow-hidden p-7 sm:col-span-2 sm:flex-row lg:col-span-3 lg:p-9">
            <div className="flex-1">
              <h3 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {t.why.impactTitle}
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
                {t.why.impactBody}
              </p>
            </div>
            <div
              className="relative flex h-36 w-64 shrink-0 items-center justify-center"
              role="img"
              aria-label="EX + CX"
            >
              <span className="orb-ex absolute left-0 flex h-36 w-36 items-center rounded-full border border-ember bg-ember/10 pl-7 font-display text-2xl font-semibold text-ember">
                EX
              </span>
              <span className="orb-cx absolute right-0 flex h-36 w-36 items-center justify-end rounded-full border border-signal bg-signal/10 pr-7 font-display text-2xl font-semibold text-signal">
                CX
              </span>
              <HeartIcon className="beat relative text-2xl text-fg" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
