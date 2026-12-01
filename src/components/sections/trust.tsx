import { CountUp } from "../motion";
import type { Messages } from "@/lib/messages/en";

// Telemetry strip: four readouts under the hero.
export function Trust({ t }: { t: Messages }) {
  return (
    <section className="border-y border-line bg-panel">
      <div className="container-x py-12 lg:py-14">
        <p className="kicker">
          <span>00</span>
          {t.trust.tagline}
        </p>
        <dl className="stagger mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {t.trust.stats.map((s) => (
            <div key={s.label} className="reveal border-l border-line-strong pl-5">
              <dd className="font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-faint">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
