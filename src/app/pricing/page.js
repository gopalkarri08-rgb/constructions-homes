import Container from "@/components/Container";
import PlanCards from "@/components/PlanCards";
import { SectionTitle } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { passForProject } from "@/lib/plans";
import { getProject } from "@/lib/project";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Pricing",
  description: "One payment for your project: $79 buying from a builder, $99 renovation, $149 addition, $299 new custom home. 14-day money-back guarantee.",
  path: "/pricing",
});

export default async function PricingPage() {
  const viewer = await getViewer();
  const payments = paymentsAvailability();
  const { project } = viewer.user ? await getProject(viewer.user.id) : { project: null };
  return (
    <Container className="py-14 sm:py-20">
      <SectionTitle
        eyebrow="Pricing"
        title="One payment for your project. Less than one inspection visit."
        lede="Pick the pass for what you are doing. Start free if you want to look around first."
        center
      />
      <div className="mt-12">
        <PlanCards
          signedIn={Boolean(viewer.user)}
          ordersReady={payments.orders}
          recommended={project?.construction_type ? passForProject(project.construction_type) : null}
        />
      </div>
    </Container>
  );
}
