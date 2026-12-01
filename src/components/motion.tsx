"use client";

import { useEffect, useRef } from "react";

// The two effects that need JavaScript. Everything else on the page (reveals,
// hovers, the scroll-lit headline) is CSS in globals.css.

// "50,000+", "50 000+", "10M+", "4 countries": the first number in the string,
// with an optional thousands separator, is what counts up.
const NUMBER = /\d+(?:[.,\s ]\d{3})*/;
const COUNT_MS = 1600;

/**
 * Counts a stat up from zero the first time it scrolls into view. The server
 * renders the final value, so it is correct without JavaScript and for
 * visitors who prefer reduced motion.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(NUMBER);
    if (
      !el ||
      !match ||
      match.index === undefined ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const raw = match[0];
    const target = Number(raw.replace(/\D/g, ""));
    const separator = raw.match(/\D/)?.[0] ?? "";
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + raw.length);
    const format = (n: number) =>
      prefix + String(n).replace(/\B(?=(\d{3})+$)/g, separator) + suffix;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / COUNT_MS);
          // Ease-out: fast at first, settling onto the final figure.
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = format(Math.round(target * eased));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}

/**
 * Feeds the pointer position to whichever `.panel-card` is under the mouse
 * (as --mx / --my), which is where the card's glow is drawn. One delegated
 * listener for the whole page; renders nothing.
 */
export function PointerGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".panel-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
