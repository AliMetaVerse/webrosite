import { SectionHeading } from "../ui";
import { StarIcon } from "../icons";
import type { Messages } from "@/lib/messages/en";

export function Customers({ t }: { t: Messages }) {
  return (
    <section id="customers" className="bg-panel py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow={t.customers.eyebrow}
          title={t.customers.title}
        />
        <div className="stagger mt-16 grid gap-6 lg:grid-cols-3">
          {t.customers.testimonials.map((c) => (
            <figure
              key={c.name}
              className="reveal panel-card lift flex flex-col p-8"
            >
              <div className="stars flex gap-1 text-ember" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="text-base" />
                ))}
              </div>
              <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-fg">
                “{c.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <span className="icon-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-xs text-signal">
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
