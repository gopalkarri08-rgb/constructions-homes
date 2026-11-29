export default function ProgressRing({ done = 0, total = 0, label = "verified" }) {
  const pct = total > 0 ? done / total : 0;
  const r = 18;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden>
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke="#9dccb0"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          transform="rotate(-90 22 22)"
        />
      </svg>
      <p className="text-sm text-cream">
        <span className="font-medium tabular-nums">
          {done} of {total}
        </span>{" "}
        <span className="text-cream-dim">{label}</span>
      </p>
    </div>
  );
}
