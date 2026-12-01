import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary: "btn-primary bg-signal text-signal-ink hover:bg-signal-strong",
  secondary:
    "text-fg ring-1 ring-inset ring-line-strong hover:bg-card hover:ring-fg/40",
  ghost: "text-signal hover:text-signal-strong",
};

// Every button on the page is an in-page anchor, so a plain <a> does the job
// without pulling the client router into each one.
export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: { variant?: ButtonVariant } & ComponentProps<"a">) {
  return (
    <a
      className={`btn inline-flex items-center justify-center gap-2 rounded-btn px-5 py-2.5 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

/** "01 ── EYEBROW" over a large display title, intro set off to the right. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <div className="reveal grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-16">
      <div>
        <p className="kicker">
          <span>{index}</span>
          {eyebrow}
        </p>
        <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-tight text-fg text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="text-lg leading-relaxed text-muted text-pretty lg:pb-1.5">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
