/** Shared class names and small presentational pieces for a consistent look. */

export const btnPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-semibold text-white shadow-sm hover:bg-gold-bright";

export const btnSecondary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line bg-ink-soft px-6 text-sm font-semibold text-cream hover:border-cream/30";

export const btnDark =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cream px-6 text-sm font-semibold text-white hover:bg-[#1c3a55]";

export const card = "rounded-xl border border-line bg-ink-soft shadow-[0_1px_2px_rgba(15,34,51,0.05)]";

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.14em] text-gold ${className}`}>{children}</p>
  );
}

export function SectionTitle({ eyebrow, title, lede, id, center = false, as: Heading = "h2" }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading id={id} className="mt-3 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-cream sm:text-4xl">
        {title}
      </Heading>
      {lede ? <p className="mt-4 text-lg leading-8 text-cream-dim">{lede}</p> : null}
    </div>
  );
}

export function Badge({ tone = "neutral", children }) {
  const tones = {
    neutral: "bg-panel text-cream-dim",
    free: "bg-[#15803d]/10 text-[#15803d]",
    accent: "bg-gold/10 text-gold",
    locked: "bg-panel text-cream-dim",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
