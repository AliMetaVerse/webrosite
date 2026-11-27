"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ArrowRightIcon } from "./icons";
import type { Messages } from "@/lib/messages/en";

// The hero's orbital system: Webropol's own module diagram, redrawn as a live
// instrument instead of a bitmap. A Survey & Reporting core, the thirteen
// modules as icon badges on a half-arc beneath it, and the two stepped bands
// that show which modules serve CX and which serve EX. The core, the bands and
// every module can be selected; a popover at the heart of the arc explains
// what was picked.

type Group = "cx" | "ex" | "both";

// Module icons, drawn on a 24 x 24 grid with a 1.6 stroke.
const ICONS: Record<string, ReactNode> = {
  "Mobile Connector": (
    <>
      <path d="M5 13v-1a7 7 0 0 1 14 0v1" />
      <rect x="4" y="13" width="3" height="5" rx="1" />
      <rect x="17" y="13" width="3" height="5" rx="1" />
      <path d="M18.5 18v1a2 2 0 0 1-2 2H13" />
    </>
  ),
  WOTT: (
    <>
      <rect x="3" y="5" width="18" height="13" rx="2" />
      <circle cx="12" cy="11.5" r="1.4" />
      <path d="M8.5 11.5a3.5 3.5 0 0 1 7 0M9 21h6" />
    </>
  ),
  Direct: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 17.5h2" />
    </>
  ),
  "AI Text Analysis": (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21M7 10.5h1.5l1-2 1.5 4 1-2H14" />
    </>
  ),
  Analytics: (
    <>
      <path d="M5 20v-4M10 20v-7M15 20v-5M20 20v-9" />
      <path d="M4 10l5-4 4 3 7-6" />
    </>
  ),
  Hierarchy: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5.5" cy="18" r="2.2" />
      <circle cx="18.5" cy="18" r="2.2" />
      <path d="M12 7.2v4.3M5.5 15.8v-2.3a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.3" />
    </>
  ),
  "BI View": (
    <>
      <path d="M4 4v16h16" />
      <path d="M8 16v-3M12 16V9M16 16v-5" />
    </>
  ),
  Integrations: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8" />
    </>
  ),
  Events: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" />
    </>
  ),
  "Case Management": (
    <path d="M4 6.5L5.5 8 8 5.5M4 12.5L5.5 14 8 11.5M4 18.5L5.5 20 8 17.5M11 7h9M11 13h9M11 19h9" />
  ),
  Whistleblower: (
    <>
      <circle cx="9" cy="14" r="5" />
      <path d="M9 9h12v4l-7 1.2M5 4l1.5 2.5M9.5 3v3" />
    </>
  ),
  eTest: (
    <>
      <path d="M4 5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
      <path d="M8.6 8.4a1.5 1.5 0 1 1 2.1 1.4c-.5.3-.7.6-.7 1.1M15 18.5l2 2 4-4" />
    </>
  ),
};

// The bands in Webropol's diagram: CX runs from the first module to Case
// Management, EX from WOTT to the last. So the first module is CX only, the
// last three are EX only, and everything between belongs to both. The order
// here is the order of `orbit.modules` in the dictionaries.
const MODULES: { name: string; group: Group }[] = [
  { name: "Mobile Connector", group: "cx" },
  { name: "WOTT", group: "both" },
  { name: "Direct", group: "both" },
  { name: "AI Text Analysis", group: "both" },
  { name: "Analytics", group: "both" },
  { name: "Hierarchy", group: "both" },
  { name: "BI View", group: "both" },
  { name: "Integrations", group: "both" },
  { name: "Events", group: "both" },
  { name: "Case Management", group: "both" },
  { name: "Whistleblower", group: "ex" },
  { name: "eTest", group: "ex" },
  { name: "360 Assessment", group: "ex" },
];

const BADGE: Record<Group, string> = { cx: "CX", ex: "EX", both: "CX + EX" };
const TEXT: Record<Group, string> = {
  cx: "text-signal",
  ex: "text-ember",
  both: "text-fg",
};

// What is selected: a module index, the core, or one of the two bands.
type Active = number | "core" | "cx" | "ex";

// Geometry, in viewBox units (1200 x 640). globals.css (.orbit, .orbit-sweep*,
// .orbit-pop) mirrors W, H, CX, CY, R and CORE.
const CX = 600;
const CY = 150;
const CORE = 125;
const R1 = 190; // inner ring, inside edge
const R2 = 255; // where the two rings meet
const R3 = 320; // outer ring, outside edge
const R = 385; // module badges
const BADGE_R = 30;
const TOUR_MS = 4200;

const deg = (d: number) => (d * Math.PI) / 180;
const round = (n: number) => Math.round(n * 10) / 10;

// Point at `angle` radians (0 = right, π/2 = straight down) and `radius`.
function at(angle: number, radius: number) {
  return {
    x: round(CX + radius * Math.cos(angle)),
    y: round(CY + radius * Math.sin(angle)),
  };
}

// SVG arc along `radius` to `angle`. `forward` runs left → bottom → right.
function arc(radius: number, angle: number, forward: boolean) {
  const p = at(angle, radius);
  return `A${radius} ${radius} 0 0 ${forward ? 0 : 1} ${p.x} ${p.y}`;
}
const move = (angle: number, radius: number) => {
  const p = at(angle, radius);
  return `${p.x} ${p.y}`;
};

// The bands swap rings where they overlap, as in the original diagram: each
// is two rings wide where it runs alone and one ring wide where they share.
const STEP_IN = deg(165); // at WOTT: EX begins, CX narrows to the inner ring
const STEP_OUT = deg(45); // at Case Management: CX ends, EX widens
const LEFT = Math.PI;
const RIGHT = 0;

const CX_BAND = `M${move(LEFT, R3)}${arc(R3, STEP_IN, true)}L${move(STEP_IN, R2)}${arc(R2, STEP_OUT, true)}L${move(STEP_OUT, R1)}${arc(R1, LEFT, false)}Z`;
const EX_BAND = `M${move(STEP_IN, R3)}${arc(R3, RIGHT, true)}L${move(RIGHT, R1)}${arc(R1, STEP_OUT, false)}L${move(STEP_OUT, R2)}${arc(R2, STEP_IN, false)}Z`;

// Baselines for the curved band labels.
const CX_TEXT_R = (R1 + R2) / 2 + 5;
const EX_TEXT_R = R2 + 5;
const textArc = (radius: number) =>
  `M${move(LEFT, radius)}${arc(radius, RIGHT, true)}`;

// Modules run left to right along the lower semicircle.
const satellites = MODULES.map((mod, i) => {
  const angle = Math.PI - (i * Math.PI) / (MODULES.length - 1);
  const cos = Math.cos(angle);
  const anchor = cos < -0.2 ? "end" : cos > 0.2 ? "start" : "middle";
  const label = at(angle, R + BADGE_R + 14);
  const dot = at(angle, R);
  const coreEdge = at(angle, CORE + 8);
  const badgeEdge = at(angle, R - BADGE_R);
  return {
    ...mod,
    dot,
    spokeFrom: coreEdge,
    spokeTo: badgeEdge,
    // Where a pulse starts, and how far it travels to reach the core.
    travel: {
      x: round(coreEdge.x - badgeEdge.x),
      y: round(coreEdge.y - badgeEdge.y),
    },
    label: anchor === "middle" ? { x: label.x, y: label.y + 12 } : label,
    anchor,
  } as const;
});

const pad = (n: number) => String(n).padStart(2, "0");

export function Orbit({
  coreLabel,
  modulesLabel,
  copy,
}: {
  coreLabel: string;
  modulesLabel: string;
  copy: Messages["hero"]["orbit"];
}) {
  const [active, setActive] = useState<Active | null>(null);
  // A click (or a control below) pins the selection; hovering only previews.
  const [pinned, setPinned] = useState(false);
  // Until the visitor touches the orbit it tours the modules by itself.
  const [touring, setTouring] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!touring) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only tick while the orbit is on screen.
    let timer: number | undefined;
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };
    const next = () =>
      setActive((a) => (typeof a === "number" ? (a + 1) % MODULES.length : 0));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return stop();
        if (timer !== undefined) return;
        timer = window.setInterval(next, TOUR_MS);
      },
      { threshold: 0.5 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [touring]);

  // Escape or a click elsewhere dismisses a pinned popover.
  useEffect(() => {
    if (!pinned) return;
    const close = () => {
      setPinned(false);
      setActive(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [pinned]);

  // Any deliberate selection ends the tour for good.
  function pin(next: Active) {
    setTouring(false);
    setPinned(true);
    setActive(next);
  }
  function step(by: 1 | -1) {
    const n = MODULES.length;
    const from = typeof active === "number" ? active : by === 1 ? -1 : 0;
    pin((from + by + n) % n);
  }
  // Hover previews, for a mouse only; on touch a tap already pins.
  const onHover = (next: Active) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    setTouring(false);
    setPinned(false);
    setActive(next);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && !pinned && !touring) setActive(null);
  };
  const targetProps = (id: Active) => ({
    onClick: () => pin(id),
    onPointerEnter: onHover(id),
  });

  // A selected band lights the modules that belong to it and dims the rest.
  const focusGroup = active === "cx" || active === "ex" ? active : null;
  const isLit = (g: Group) => !focusGroup || g === focusGroup || g === "both";

  // With nothing selected the readout falls back to the core.
  const shown: Active = active ?? "core";
  const info =
    typeof shown === "number"
      ? {
          title: MODULES[shown].name,
          group: MODULES[shown].group,
          ...copy.modules[shown],
        }
      : shown === "core"
        ? { title: coreLabel, group: "both" as Group, ...copy.core }
        : { title: copy.groups[shown], group: shown as Group, ...copy[shown] };
  const count =
    typeof shown === "number"
      ? `${pad(shown + 1)} / ${MODULES.length}`
      : focusGroup
        ? `${pad(MODULES.filter((m) => isLit(m.group)).length)} / ${MODULES.length}`
        : "";

  const details = (
    <div key={String(shown)} className="swap-in">
      <p
        className={`font-mono text-[0.8em] uppercase tracking-[0.14em] ${TEXT[info.group]}`}
      >
        {BADGE[info.group]}
        {info.group === "both" ? null : (
          <span className="text-faint">
            {" · "}
            {copy.groups[info.group]}
          </span>
        )}
      </p>
      <h3 className="mt-[0.5em] font-display text-[1.6em] font-semibold leading-tight tracking-tight text-fg">
        {info.title}
      </h3>
      <p className="mt-[0.2em] font-medium text-fg">{info.tag}</p>
      <p className="mt-[0.45em] leading-snug text-muted">{info.body}</p>
    </div>
  );

  return (
    <div ref={rootRef}>
      <div className="orbit" onPointerLeave={onLeave}>
        <div className="orbit-sweep-clip" aria-hidden="true">
          <div className="orbit-sweep" />
        </div>

        <svg
          viewBox="0 0 1200 640"
          className="absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="orbit-core" cx="38%" cy="30%" r="80%">
              <stop offset="0" stopColor="#3a9bb0" />
              <stop offset="0.55" stopColor="#1b6076" />
              <stop offset="1" stopColor="#0b3344" />
            </radialGradient>
            <path id="orbit-cx-text" d={textArc(CX_TEXT_R)} />
            <path id="orbit-ex-text" d={textArc(EX_TEXT_R)} />
          </defs>

          {/* CX and EX bands */}
          <g
            className="orbit-band text-signal"
            data-active={active === "cx"}
            {...targetProps("cx")}
          >
            <path d={CX_BAND} />
            <text className="orbit-band-label">
              <textPath href="#orbit-cx-text" startOffset="30%" textAnchor="middle">
                {copy.bandCx}
              </textPath>
            </text>
          </g>
          <g
            className="orbit-band text-ember"
            data-active={active === "ex"}
            {...targetProps("ex")}
          >
            <path d={EX_BAND} />
            <text className="orbit-band-label">
              <textPath href="#orbit-ex-text" startOffset="87.5%" textAnchor="middle">
                {copy.bandEx}
              </textPath>
            </text>
          </g>

          {/* Spokes run over the bands, from the core to each badge. */}
          <g className="pointer-events-none">
            {satellites.map((s, i) => (
              <line
                key={s.name}
                x1={s.spokeFrom.x}
                y1={s.spokeFrom.y}
                x2={s.spokeTo.x}
                y2={s.spokeTo.y}
                className={`orbit-spoke ${isLit(s.group) ? "" : "opacity-30"}`}
                data-active={active === i}
              />
            ))}
          </g>

          {/* An answer travelling from the selected module to the core. */}
          {typeof active === "number" ? (
            <circle
              key={active}
              cx={satellites[active].spokeTo.x}
              cy={satellites[active].spokeTo.y}
              r="4"
              className="orbit-pulse pointer-events-none"
              style={
                {
                  "--tx": `${satellites[active].travel.x}px`,
                  "--ty": `${satellites[active].travel.y}px`,
                } as CSSProperties
              }
            />
          ) : null}

          {/* Module badges: icon in a ringed disc, name beside it. */}
          {satellites.map((s, i) => (
            <g
              key={s.name}
              className={`orbit-sat ${isLit(s.group) ? "" : "opacity-30"}`}
              data-active={active === i}
              {...targetProps(i)}
            >
              {/* Generous invisible hit area */}
              <circle cx={s.dot.x} cy={s.dot.y} r={BADGE_R + 10} fill="transparent" />
              <g className="orbit-sat-badge">
                <circle
                  cx={s.dot.x}
                  cy={s.dot.y}
                  r={BADGE_R}
                  className="orbit-sat-ring"
                />
                {ICONS[s.name] ? (
                  <g
                    className="orbit-sat-icon"
                    transform={`translate(${round(s.dot.x - 15.6)} ${round(s.dot.y - 15.6)}) scale(1.3)`}
                  >
                    {ICONS[s.name]}
                  </g>
                ) : (
                  // 360 Assessment is its own wordmark rather than a pictogram.
                  <text
                    x={s.dot.x}
                    y={s.dot.y + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="orbit-sat-word font-display text-[19px] font-bold"
                  >
                    360°
                  </text>
                )}
              </g>
              <text
                x={s.label.x}
                y={s.label.y}
                textAnchor={s.anchor}
                dominantBaseline="middle"
                className="orbit-sat-label hidden text-[15px] font-semibold lg:block"
              >
                {s.name}
              </text>
            </g>
          ))}

          {/* Core */}
          <g
            className="orbit-core"
            data-active={active === "core"}
            {...targetProps("core")}
          >
            <circle
              cx={CX}
              cy={CY}
              r={CORE + 14}
              className="orbit-halo stroke-signal/50"
            />
            <circle cx={CX} cy={CY} r={CORE} fill="url(#orbit-core)" />
            <circle cx={CX} cy={CY} r={CORE} className="orbit-core-rim" />
            {/* Webropol "W" mark — 40 x 34 artwork, scaled and centred. */}
            <g transform={`translate(${CX - 46} ${CY - 68}) scale(2.3)`}>
              <polygon fill="#E85F0B" points="27.2,34 18.2,0 21.8,0 30.9,34" />
              <polygon fill="#6BB458" points="27.2,34 36.3,0 40,0 30.9,34" />
              <polygon fill="#48BDD6" points="12.8,34 3.7,0 0,0 9.1,34" />
              <polygon fill="#FFFFFF" points="12.8,34 21.8,0 18.2,0 9.1,34" />
            </g>
            <text
              x={CX}
              y={CY + 48}
              textAnchor="middle"
              className="hidden fill-white text-[17px] font-semibold sm:block"
            >
              {coreLabel}
            </text>
          </g>
        </svg>

        {/* Popover at the heart of the arc (large screens). It never takes the
            pointer, so the bands and badges beneath it stay reachable. */}
        {active !== null ? (
          <div className="orbit-pop hidden lg:block" role="presentation">
            {details}
          </div>
        ) : null}
      </div>

      {/* Controls and readout as real text. This is the keyboard and
          screen-reader path through the diagram, and the whole readout on
          small screens, where the arc has no room for labels or a popover. */}
      <div className="container-x mt-8 lg:mt-2">
        <h2 className="sr-only">{modulesLabel}</h2>
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between gap-3">
            <div
              className="flex rounded-btn border border-line bg-card p-1 font-mono text-xs tracking-wider"
              role="group"
              aria-label={modulesLabel}
            >
              {(
                [
                  ["core", copy.all, "text-fg"],
                  ["cx", "CX", "text-signal"],
                  ["ex", "EX", "text-ember"],
                ] as const
              ).map(([id, label, tone]) => {
                const on = id === "core" ? !focusGroup : focusGroup === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    title={id === "core" ? undefined : copy.groups[id]}
                    onClick={() => pin(id)}
                    className={`rounded-btn px-3.5 py-1.5 transition-colors ${
                      on ? `bg-panel ${tone}` : "text-faint hover:text-fg"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              <span className="mr-2 font-mono text-xs text-faint">{count}</span>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={copy.previous}
                title={copy.previous}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <ArrowRightIcon className="rotate-180 text-base" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={copy.next}
                title={copy.next}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <ArrowRightIcon className="text-base" />
              </button>
            </div>
          </div>

          {/* Visible below `lg`; on large screens the popover shows the same
              text, so this stays for assistive tech only. Announced once the
              visitor is driving, not during the tour. */}
          <div
            className="panel-card mt-3 min-h-[11.5rem] p-6 text-left sm:p-7 lg:sr-only"
            aria-live={touring ? "off" : "polite"}
          >
            {details}
          </div>

          <p className="mt-3 text-center text-sm text-faint">{copy.hint}</p>
        </div>

        {/* Where the arc is too small to label, the modules are chips. */}
        <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:hidden">
          {MODULES.map((m, i) => (
            <li key={m.name}>
              <button
                type="button"
                aria-pressed={active === i}
                onClick={() => pin(i)}
                className={`rounded-btn border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active === i
                    ? "border-signal bg-card text-fg"
                    : `border-line bg-card text-muted ${isLit(m.group) ? "" : "opacity-40"}`
                }`}
              >
                {m.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
