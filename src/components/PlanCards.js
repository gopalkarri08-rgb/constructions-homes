import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { EXTENSION, formatMoney, PASSES, REFUND_CONDITIONS, REFUND_SHORT } from "@/lib/plans";

const EVERY_PASS = [
  "Every stage and check, shaped to your project",
  "AI review of site photos, your contract and builder bids",
  "Payments with lien waivers, change orders, inspections",
  "Schedule, selections and allowances",
  "Photo diary by room and wall, shareable handover report",
];

const FREE = ["All stage overviews", "The full Framing stage", "Contract checklist", "Warranty walkthrough checklist", "Progress saved to your account"];

const ORDER = ["buyer", "renovation", "addition", "full_pass"];
const BLURB = {
  buyer: "Buying a new home from a production builder.",
  renovation: "Kitchen, bath, basement or whole-house renovation.",
  addition: "A room, second story, garage conversion or ADU.",
  full_pass: "Building a custom house, from foundation to keys.",
};

function destination(plan, signedIn) {
  const next = `/checkout?plan=${plan}`;
  return signedIn ? next : `/signup?next=${encodeURIComponent(next)}`;
}

function FeatureList({ items }) {
  return (
    <ul className="mt-5 space-y-2">
      {items.map((line) => (
        <li key={line} className="flex gap-2.5 text-sm leading-6 text-cream">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />
          {line}
        </li>
      ))}
    </ul>
  );
}

/**
 * Passes by project type. `recommended` is the pass for the signed-in owner's project, shown
 * first and highlighted; otherwise the new custom home pass is highlighted.
 */
export default function PlanCards({ signedIn = false, ordersReady = false, recommended = null, showFree = true }) {
  const featured = recommended || "full_pass";
  return (
    <div className="space-y-8">
      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ORDER.map((id) => {
          const pass = PASSES[id];
          const isFeatured = id === featured;
          return (
            <article
              key={id}
              className={`relative flex h-full flex-col rounded-xl border bg-ink-soft p-6 ${
                isFeatured ? "border-gold shadow-lg ring-1 ring-gold" : "border-line shadow-sm"
              }`}
            >
              {isFeatured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
                  {recommended ? "For your project" : "Most complete"}
                </span>
              ) : null}
              <h3 className="font-display text-lg font-bold text-cream">{pass.name}</h3>
              <p className="mt-1 min-h-[2.5rem] text-sm text-cream-dim">{BLURB[id]}</p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">{formatMoney(pass.price)}</span>
                <span className="text-sm text-cream-dim">one time · {pass.cadence}</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-cream">{pass.summary}</p>
              <div className="mt-auto flex flex-col pt-6">
                {ordersReady ? (
                  <Link
                    href={destination(id, signedIn)}
                    className={`inline-flex h-11 items-center justify-center rounded-lg text-sm font-semibold ${
                      isFeatured ? "bg-gold text-white hover:bg-gold-bright" : "border border-line text-cream hover:border-cream/30"
                    }`}
                  >
                    Get this pass
                  </Link>
                ) : (
                  <p className="inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm text-cream-dim">
                    Payments coming soon
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl border border-line bg-ink-soft p-6">
          <p className="font-display text-lg font-bold text-cream">Every pass includes</p>
          <FeatureList items={EVERY_PASS} />
          <p className="mt-4 text-sm text-cream-dim">
            Project running long? Add an extra month to any pass for {formatMoney(EXTENSION.price)}. Moving to a bigger
            project type? Upgrade and pay only the difference.
          </p>
        </div>
        {showFree ? (
          <div className="flex flex-col rounded-xl border border-line bg-ink-soft p-6">
            <p className="font-display text-lg font-bold text-cream">Free</p>
            <p className="mt-1 text-sm text-cream-dim">Try it before you pay.</p>
            <FeatureList items={FREE} />
            <Link
              href={signedIn ? "/dashboard" : "/signup"}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm font-semibold text-cream hover:border-cream/30"
            >
              {signedIn ? "Go to my project" : "Create free account"}
            </Link>
          </div>
        ) : null}
      </div>

      <p className="mx-auto flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-6 text-cream-dim">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />
        <span>
          {REFUND_SHORT} on every pass. {REFUND_CONDITIONS}{" "}
          <Link href="/refunds" className="font-semibold text-gold">Refund policy</Link>. One-time payments, nothing renews.
        </span>
      </p>
    </div>
  );
}
