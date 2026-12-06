import Container from "@/components/Container";
import PlanCards from "@/components/PlanCards";
import { SectionTitle } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Pricing",
  description: "Start free. Upgrade to one stage, the full Project Pass, or monthly when you need the full checklists.",
  path: "/pricing",
});

export default async function PricingPage() {
  const viewer = await getViewer();
  const payments = paymentsAvailability();
  return (
    <Container className="py-14 sm:py-20">
      <SectionTitle
        eyebrow="Pricing"
        title="Less than the cost of one fix after the drywall is up."
        lede="Start free. Upgrade when you reach the stages you need."
        center
      />
      <div className="mt-12">
        <PlanCards signedIn={Boolean(viewer.user)} ordersReady={payments.orders} monthlyReady={payments.monthly} />
      </div>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-6 text-cream-dim">
        Monthly can be cancelled any time and stays open until the end of the period you paid for. The Project
        Pass and single-stage plans are one-time payments that do not renew.
      </p>
    </Container>
  );
}
