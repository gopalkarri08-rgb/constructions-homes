import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { EXTENSION, formatMoney, REFUND_CONDITIONS, REFUND_SHORT, SELLING } from "@/lib/plans";

const ONE_STAGE = [
  "Every check for the stage you pick",
  "AI review of photos for that stage",
  "Buy the next stage whenever you get to it",
  "Buy the same stage again to add 3 months",
];

const ALL_STAGES = [
  "Every stage and check, shaped to your project",
  "AI review of photos, your contract and builder bids",
  "Payments with lien waivers, change orders, inspections",
  "Schedule, selections, photo diary and handover report",
  "Stages you already bought come off the price",
];

const FREE = ["All stage overviews", "The full Framing stage", "Contract checklist", "Warranty walkthrough checklist", "Progress saved to your account"];

function destination(next, signedIn) {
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

function PlanCard({ plan, items, href, cta, featured, ordersReady, note }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-xl border bg-ink-soft p-6 ${
        featured ? "border-gold shadow-lg ring-1 ring-gold" : "border-line shadow-sm"
      }`}
    >
      {featured ? (
        <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">Most complete</span>
      ) : null}
      <h3 className="font-display text-lg font-bold text-cream">{plan.name}</h3>
      <p className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">{formatMoney(plan.price)}</span>
        <span className="text-sm text-cream-dim">one time · {plan.cadence}</span>
      </p>
      <p className="mt-3 text-sm leading-6 text-cream">{plan.summary}</p>
      <FeatureList items={items} />
      {note ? <p className="mt-4 text-sm text-cream-dim">{note}</p> : null}
      <div className="mt-auto flex flex-col pt-6">
        {ordersReady ? (
          <Link
            href={href}
            className={`inline-flex h-11 items-center justify-center rounded-lg text-sm font-semibold ${
              featured ? "bg-gold text-white hover:bg-gold-bright" : "border border-line text-cream hover:border-cream/30"
            }`}
          >
            {cta}
          </Link>
        ) : (
          <p className="inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm text-cream-dim">
            Payments coming soon
          </p>
        )}
      </div>
    </article>
  );
}

/**
 * The two plans. On a stage page, pass `stage` so One stage buys that stage directly.
 */
export default function PlanCards({ signedIn = false, ordersReady = false, showFree = true, stage = null }) {
  const oneStageHref = destination(`/checkout?plan=stage${stage ? `&stage=${stage.slug}` : ""}`, signedIn);
  return (
    <div className="space-y-8">
      <div className={`grid items-stretch gap-5 ${showFree ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        <PlanCard
          plan={SELLING.stage}
          items={ONE_STAGE}
          href={oneStageHref}
          cta={stage ? `Get ${stage.title}` : "Choose a stage"}
          ordersReady={ordersReady}
        />
        <PlanCard
          plan={SELLING.full_pass}
          items={ALL_STAGES}
          href={destination("/checkout?plan=full_pass", signedIn)}
          cta="Get All stages"
          featured
          ordersReady={ordersReady}
          note={`Project running long? Add an extra month for ${formatMoney(EXTENSION.price)}.`}
        />
        {showFree ? (
          <div className="flex flex-col rounded-xl border border-line bg-ink-soft p-6">
            <h3 className="font-display text-lg font-bold text-cream">Free</h3>
            <p className="mt-1 text-sm text-cream-dim">Try it before you pay.</p>
            <FeatureList items={FREE} />
            <Link
              href={signedIn ? "/dashboard" : "/signup"}
              className="mt-auto inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm font-semibold text-cream hover:border-cream/30"
            >
              {signedIn ? "Go to my project" : "Create free account"}
            </Link>
          </div>
        ) : null}
      </div>

      <p className="mx-auto flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-6 text-cream-dim">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />
        <span>
          {REFUND_SHORT}. {REFUND_CONDITIONS}{" "}
          <Link href="/refunds" className="font-semibold text-gold">Refund policy</Link>. One-time payments, nothing renews.
        </span>
      </p>
    </div>
  );
}
