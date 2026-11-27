import type { Messages } from "@/lib/messages/en";

export function Mission({ t }: { t: Messages }) {
  return (
    <section className="relative overflow-hidden bg-surface py-28 lg:py-44">
      <div className="orbit-lines" aria-hidden="true" />
      <div className="container-x relative">
        <p className="kicker reveal">
          <span>03</span>
          {t.mission.eyebrow}
        </p>
        <p className="reveal mt-10 max-w-5xl font-display text-3xl font-medium leading-[1.12] tracking-tight text-fg text-balance sm:text-5xl lg:text-6xl">
          {t.mission.headline}
        </p>
        <p className="reveal mt-10 max-w-xl text-lg leading-relaxed text-muted">
          {t.mission.body}
        </p>
      </div>
    </section>
  );
}
