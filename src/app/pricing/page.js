import Container from "@/components/Container";
import PlanCards from "@/components/PlanCards";
import { SectionTitle } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Pricing",
  description: "One stage for $39 or all stages for $199. One-time payments, 7-day money-back guarantee.",
  path: "/pricing",
});

export default async function PricingPage() {
  const viewer = await getViewer();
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
      <div className="mt-12">
        <PlanCards signedIn={Boolean(viewer.user)} ordersReady={payments.orders} />
      </div>
    </Container>
  );
}
