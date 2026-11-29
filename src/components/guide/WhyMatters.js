import { Sparkles } from "lucide-react";

export default function WhyMatters({ why = [], timeHint }) {
  if (!why.length && !timeHint) return null;
  return (
    <section className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-4">
      <div className="flex items-center gap-2 text-gold">
        <Sparkles className="h-5 w-5" aria-hidden />
        <h2 className="font-display text-xl font-semibold">Why this matters</h2>
      </div>
      {timeHint ? (
        <p className="mt-3 inline-flex rounded-full border border-gold/30 px-2 py-0.5 text-xs text-gold">{timeHint}</p>
      ) : null}
      <ul className="mt-3 space-y-2">
        {why.map((line) => (
          <li key={line} className="max-w-prose text-base leading-6 text-cream">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
