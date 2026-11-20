"use client";

import { useI18n } from "@/lib/i18n";

export function Trust() {
  const { t } = useI18n();
  return (
    <section className="border-y border-line bg-surface">
      <div className="container-x py-10">
        <p className="text-center text-sm font-medium text-faint">
          {t.trust.tagline}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {t.trust.stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-faint">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
