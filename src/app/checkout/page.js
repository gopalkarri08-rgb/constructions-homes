import Link from "next/link";
import { redirect } from "next/navigation";
import Container from "@/components/Container";
import PayButton from "@/components/PayButton";
import DodoPayButton from "@/components/DodoPayButton";
import { getPublicStage } from "@/data/stages-public";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { formatMoney, isPlanId, PLANS, quote, REFUND_CONDITIONS, REFUND_SHORT } from "@/lib/plans";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Checkout",
  description: "Pay for a Constructions.homes pass.",
  path: "/checkout",
});

export default async function CheckoutPage({ searchParams }) {
  const params = await searchParams;
  const planId = params.plan;
  const stageSlug = params.stage || "";
  const viewer = await getViewer();
  const query = new URLSearchParams();
  if (planId) query.set("plan", planId);
  if (stageSlug) query.set("stage", stageSlug);
  const next = `/checkout?${query.toString()}`;

  if (!viewer.configured) {
    return (
      <Container className="py-16">
        <h1 className="font-display text-4xl font-semibold text-cream">Checkout</h1>
        <p className="mt-4 max-w-lg text-cream-dim">Accounts are not connected yet.</p>
      </Container>
    );
  }
  if (!viewer.user) redirect(`/login?next=${encodeURIComponent(next)}`);

  const payments = paymentsAvailability();
  const plan = isPlanId(planId) ? PLANS[planId] : null;
  const stage = null;
  const ready = payments.orders;
  const priced = plan ? quote(planId, viewer.memberships) : null;
  const invalid = !plan;

  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-lg">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Checkout</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
          {invalid ? "Choose a plan" : plan.name}
        </h1>
        {invalid ? (
          <p className="mt-4 text-cream-dim">
            That link does not match a membership.{" "}
            <Link href="/pricing" className="text-gold underline decoration-gold/40 underline-offset-4">
              See the plans
            </Link>
            .
          </p>
        ) : (
          <>
            <p className="mt-5 font-display text-5xl font-semibold text-cream">
              {formatMoney(priced?.ok ? priced.amount : plan.price)}
            </p>
            <p className="mt-2 text-sm text-gold">One time · {plan.cadence}</p>
            {priced?.ok && priced.credit ? (
              <p className="mt-2 text-sm text-cream-dim">
                Upgrade: {formatMoney(plan.price)} minus the {formatMoney(priced.credit)} you paid for your {PLANS[priced.from].name} pass.
              </p>
            ) : null}
            <p className="mt-4 text-base leading-7 text-cream-dim">{plan.summary}</p>
            {priced && !priced.ok ? (
              <p className="mt-4 rounded-lg border border-line bg-panel px-4 py-3 text-sm text-cream">
                {priced.message}{" "}
                <Link href="/pricing" className="font-semibold text-gold">See the passes</Link>
              </p>
            ) : null}
            <div className="mt-8">
              {priced && !priced.ok ? null : ready ? (
                payments.provider === "dodo" ? (
                  <DodoPayButton plan={plan.id} label={`Pay ${formatMoney(priced?.ok ? priced.amount : plan.price)}`} />
                ) : (
                  <PayButton
                  plan={plan.id}
                  stageSlug={stage?.slug}
                  label={`Pay ${formatMoney(priced?.ok ? priced.amount : plan.price)}`}
                />
                )
              ) : (
                <p className="inline-flex h-12 items-center rounded-lg border border-line px-5 text-sm text-cream-dim">
                  Payments coming soon
                </p>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-dim">
              A secure payment window opens next. Your pass turns on as soon as the payment is confirmed. {REFUND_SHORT}:{" "}
              {REFUND_CONDITIONS}{" "}
              <Link href="/refunds" className="font-semibold text-gold">Refund policy</Link>
            </p>
          </>
        )}
      </div>
    </Container>
  );
}
