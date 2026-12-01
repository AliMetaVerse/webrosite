import { Fragment, type CSSProperties } from "react";
import type { Messages } from "@/lib/messages/en";

export function Mission({ t }: { t: Messages }) {
  const words = t.mission.headline.split(" ");
  return (
    // `overflow-clip`, not `overflow-hidden`: a hidden box is a scroll container,
    // which would become the (never scrolling) timeline for the reveals inside.
    <section className="relative overflow-clip bg-surface py-28 lg:py-44">
      <div className="orbit-lines" aria-hidden="true" />
      <div className="container-x relative">
        <p className="kicker reveal">
          <span>03</span>
          {t.mission.eyebrow}
        </p>
        {/* Each word is its own span so the headline can light up word by
            word as it is scrolled through (`.scrub` in globals.css). */}
        <p className="scrub mt-10 max-w-5xl font-display text-3xl font-medium leading-[1.12] tracking-tight text-fg text-balance sm:text-5xl lg:text-6xl">
          {words.map((word, i) => (
            <Fragment key={i}>
              <span style={{ "--p": i / words.length } as CSSProperties}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </p>
        <p className="reveal mt-10 max-w-xl text-lg leading-relaxed text-muted">
          {t.mission.body}
        </p>
      </div>
    </section>
  );
}
