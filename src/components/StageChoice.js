"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useState } from "react";
import { formatMoney, PLANS } from "@/lib/plans";

export default function StageChoice({ stages, signedIn, paymentsReady }) {
  const [slug, setSlug] = useState(stages[0]?.slug ?? "");
  const next = `/checkout?plan=stage&stage=${slug}`;
  const href = signedIn ? next : `/signup?next=${encodeURIComponent(next)}`;
  const plan = PLANS.stage;

  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-ink-soft p-6 shadow-sm">
      <h3 className="font-display text-lg font-bold text-cream">Single stage</h3>
      <p className="mt-1 text-sm text-cream-dim">Just the stage you are in now.</p>
      <p className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">{formatMoney(plan.price)}</span>
        <span className="text-sm text-cream-dim">per stage</span>
      </p>
      <ul className="mt-6 space-y-2.5">
        {["Every check for one stage", "Red flags and builder questions", "6 months of access"].map((line) => (
          <li key={line} className="flex gap-2.5 text-sm leading-6 text-cream">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />
            {line}
          </li>
        ))}
      </ul>
      <label htmlFor="stage-choice" className="mt-6 text-sm font-medium text-cream">
        Choose a stage
      </label>
      <select
        id="stage-choice"
        value={slug}
        onChange={(event) => setSlug(event.target.value)}
        className="mt-2 h-11 w-full rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
      >
        {stages.map((stage) => (
          <option key={stage.slug} value={stage.slug}>
            {stage.id}. {stage.title}
          </option>
        ))}
      </select>
      <div className="mt-auto flex flex-col">
        {paymentsReady ? (
          <Link href={href} className="mt-6 inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm font-semibold text-cream hover:border-cream/30">
            Buy this stage
          </Link>
        ) : (
          <p className="mt-6 inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm text-cream-dim">
            Payments coming soon
          </p>
        )}
      </div>
    </article>
  );
}
