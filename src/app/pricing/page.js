import Container from "@/components/Container";
import PlanCards from "@/components/PlanCards";
import { SectionTitle } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { getViewer } from "@/lib/session";
import { findPromo } from "@/lib/promo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Pricing",
  description: "One stage for $39 or all stages for $199. One-time payments, 7-day money-back guarantee.",
  path: "/pricing",
});

export default async function PricingPage({ searchParams }) {
  const params = await searchParams;
  const viewer = await getViewer();
  const promoCheck = params.code ? await findPromo(params.code, { kind: "discount" }) : null;
  const promo = promoCheck?.ok ? promoCheck.promo : null;
  const payments = paymentsAvailability();
  return (
    <Container className="py-14 sm:py-20">
      <SectionTitle
        eyebrow="Pricing"
        as="h1"
        title="Pay for one stage, or open them all."
        lede="Start with the stage you are in now and add the next when you get there, or open every stage at once. Framing is free to try."
        center
      />
      {promo ? (
        <p className="mx-auto mt-8 max-w-xl rounded-lg border border-[#15803d]/30 bg-[#15803d]/5 px-4 py-3 text-center text-sm text-cream">
          Code <strong>{promo.code}</strong>: {promo.percent_off}% off is applied at checkout
          {promo.expires_at ? ` until ${new Date(promo.expires_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : ""}.
        </p>
      ) : promoCheck && !promoCheck.ok ? (
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-cream-dim">{promoCheck.message}</p>
      ) : null}
      <p className="mt-6 text-center text-sm text-cream-dim">
        Got a gift code from your lender, realtor or inspector? <Link href="/redeem" className="font-semibold text-gold">Redeem it</Link>.
      </p>
      <div className="mt-12">
        <PlanCards signedIn={Boolean(viewer.user)} ordersReady={payments.orders} />
      </div>
    </Container>
  );
}
