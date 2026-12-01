import { Button } from "../ui";
import { ArrowRightIcon, SparklesIcon } from "../icons";
import { Orbit } from "../orbit";
import type { Messages } from "@/lib/messages/en";

export function Hero({ t }: { t: Messages }) {
  return (
    <section className="relative overflow-hidden bg-surface pb-16 lg:pb-24">
      <div className="starfield" aria-hidden="true" />
      <div className="nebula" aria-hidden="true" />

      <div className="container-x relative flex flex-col items-center pt-32 text-center sm:pt-40">
        <p className="rise inline-flex items-center gap-2 rounded-btn border border-line-strong px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-signal">
          <SparklesIcon className="twinkle text-sm" />
          {t.hero.badge}
        </p>

        <h1 className="rise-solid mt-8 max-w-[14ch] font-display text-[clamp(2.75rem,10.5vw,8.25rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-fg text-balance ">
          {t.hero.title1} <span className="text-gradient">{t.hero.title2}</span>
        </h1>

        <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty sm:text-xl [animation-delay:160ms]">
          {t.hero.cinematicSub}
        </p>

        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">
          <Button href="#contact" className="px-7 py-3.5 text-base">
            {t.hero.demo}
            <ArrowRightIcon className="text-base" />
          </Button>
          <Button
            href="#platform"
            variant="secondary"
            className="px-7 py-3.5 text-base"
          >
            {t.hero.explore}
          </Button>
        </div>
      </div>

      <div className="rise relative mx-auto mt-14 max-w-[75rem] [animation-delay:320ms] sm:mt-20">
        <Orbit
          coreLabel={t.hero.core}
          modulesLabel={t.hero.modules}
          copy={t.hero.orbit}
        />
      </div>
    </section>
  );
}
