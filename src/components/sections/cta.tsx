import type { CSSProperties } from "react";
import { Button } from "../ui";
import { ArrowRightIcon, CheckIcon } from "../icons";
import type { Messages } from "@/lib/messages/en";

// Closing panel: sunrise over the planet's limb.
export function CTA({ t }: { t: Messages }) {
  return (
    <section className="bg-surface pb-24 lg:pb-36">
      <div className="container-x">
        <div className="reveal panel-card relative overflow-hidden px-6 pb-44 pt-16 text-center sm:px-12 sm:pb-56 lg:pt-24">
          <div className="starfield" aria-hidden="true" />
          <div
            className="limb left-1/2 top-[calc(100%-7rem)] aspect-square w-[170%] -translate-x-1/2 sm:top-[calc(100%-10rem)] sm:w-[120%]"
            style={{ "--c": "var(--signal)" } as CSSProperties}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-fg text-balance sm:text-6xl">
              {t.cta.title}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              {t.cta.body}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="#contact" className="px-7 py-3.5 text-base">
                {t.cta.demo}
                <ArrowRightIcon className="text-base" />
              </Button>
              <Button
                href="#login"
                variant="secondary"
                className="px-7 py-3.5 text-base"
              >
                {t.cta.login}
              </Button>
            </div>
            <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2">
              {t.cta.points.map((p) => (
                <li
                  key={p}
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted"
                >
                  <CheckIcon className="text-base text-signal" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
