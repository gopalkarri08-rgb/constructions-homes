import Link from "next/link";
import { Check } from "lucide-react";
import { publicStages } from "@/data/stages-public";
import { formatMoney, PLANS } from "@/lib/plans";
import StageChoice from "./StageChoice";

const FEATURES = {
  free: ["Before-you-sign contract checklist", "All stage overviews", "The full Framing stage", "Progress saved to your account", "Warranty walkthrough checklist"],
  full_pass: [
    "Every stage and check, shaped to your house: new build, renovation or addition",
    "AI photo review on every check",
    "AI contract review and builder bid comparison",
    "Builder license and insurance checklist",
    "Payments with lien waivers, change orders and inspections",
    "Schedule with late-stage alerts, selections and allowances",
    "Photo diary by room and wall, and a shareable handover report",
    "12 months of access; the warranty walkthrough stays free after that",
  ],
  monthly: ["Everything in the Project Pass", "Billed monthly", "Cancel any time"],
};

function destination(plan, signedIn) {
  const next = `/checkout?plan=${plan}`;
  return signedIn ? next : `/signup?next=${encodeURIComponent(next)}`;
}

function FeatureList({ items }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {items.map((line) => (
        <li key={line} className="flex gap-2.5 text-sm leading-6 text-cream">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />
          {line}
        </li>
      ))}
    </ul>
  );
}

function PlanShell({ featured, children }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-xl border bg-ink-soft p-6 ${
        featured ? "border-gold shadow-lg ring-1 ring-gold" : "border-line shadow-sm"
      }`}
    >
      {featured ? (
        <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
          Best for a full project
        </span>
      ) : null}
      {children}
    </article>
  );
}

function Price({ amount, cadence }) {
  return (
    <p className="mt-4 flex items-baseline gap-2">
      <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">{amount}</span>
      <span className="text-sm text-cream-dim">{cadence}</span>
    </p>
  );
}

function Action({ href, ready, featured, children }) {
  if (!ready) {
    return (
      <p className="mt-8 inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm text-cream-dim">
        Payments coming soon
      </p>
    );
  }
  return (
    <Link
      href={href}
      className={`mt-8 inline-flex h-11 items-center justify-center rounded-lg text-sm font-semibold ${
        featured ? "bg-gold text-white hover:bg-gold-bright" : "border border-line text-cream hover:border-cream/30"
      }`}
    >
      {children}
    </Link>
  );
}

export default function PlanCards({ signedIn = false, ordersReady = false, monthlyReady = false, showFree = true }) {
  const full = PLANS.full_pass;
  const monthly = PLANS.monthly;
  return (
    <div className={`grid items-stretch gap-5 sm:grid-cols-2 ${showFree ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {showFree ? (
        <PlanShell>
          <h3 className="font-display text-lg font-bold text-cream">Free</h3>
          <p className="mt-1 text-sm text-cream-dim">Try it on a real stage.</p>
          <Price amount="$0" cadence="forever" />
          <FeatureList items={FEATURES.free} />
          <div className="mt-auto flex flex-col">
            <Link
              href={signedIn ? "/dashboard" : "/signup"}
              className="mt-8 inline-flex h-11 items-center justify-center rounded-lg border border-line text-sm font-semibold text-cream hover:border-cream/30"
            >
              {signedIn ? "Go to my build" : "Create free account"}
            </Link>
          </div>
        </PlanShell>
      ) : null}
      <StageChoice stages={publicStages.filter((stage) => !stage.free)} signedIn={signedIn} paymentsReady={ordersReady} />
      <PlanShell featured>
        <h3 className="font-display text-lg font-bold text-cream">{full.name}</h3>
        <p className="mt-1 text-sm text-cream-dim">One payment for the whole build.</p>
        <Price amount={formatMoney(full.price)} cadence="one time" />
        <FeatureList items={FEATURES.full_pass} />
        <div className="mt-auto flex flex-col">
          <Action href={destination(full.id, signedIn)} ready={ordersReady} featured>
            Get the Project Pass
          </Action>
        </div>
      </PlanShell>
      <PlanShell>
        <h3 className="font-display text-lg font-bold text-cream">{monthly.name}</h3>
        <p className="mt-1 text-sm text-cream-dim">For renovations and shorter projects.</p>
        <Price amount={formatMoney(monthly.price)} cadence="per month" />
        <FeatureList items={FEATURES.monthly} />
        <div className="mt-auto flex flex-col">
          <Action href={destination(monthly.id, signedIn)} ready={monthlyReady}>
            Start monthly
          </Action>
        </div>
      </PlanShell>
    </div>
  );
}
