import Link from "next/link";
import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import PaymentScheduleTool from "@/components/tools/PaymentScheduleTool";
import ToolCta from "@/components/tools/ToolCta";
import { Eyebrow } from "@/components/ui";
import { NON_STAGE_COST } from "@/content/costs";
import { publicStages } from "@/data/stages-public";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Is my construction payment schedule front-loaded? Free checker",
  description:
    "Enter your builder's payment schedule and see, at each payment, how much you will have paid against how much of the house is actually built. Free, no account needed.",
  path: "/tools/payment-schedule",
});

export default function PaymentSchedulePage() {
  const stages = publicStages.map(({ slug, title, costShare }) => ({ slug, title, share: costShare }));
  const fees = NON_STAGE_COST.find((c) => c.key === "fees")?.share ?? 7.6;
  const other = NON_STAGE_COST.find((c) => c.key === "other")?.share ?? 2.1;
  return (
    <Container className="py-12 sm:py-16">
      <Link href="/tools" className="text-sm text-cream-dim hover:text-cream">← Free tools</Link>
      <Eyebrow className="mt-5">Free tool</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">Is your payment schedule front-loaded?</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-dim">
        Copy each payment from your contract. At every payment you will see how much you have paid against how much of a typical house is built by then.
        If you pay ahead of the work and the builder stops, that money is hard to get back.
      </p>
      <div className="mt-10">
        <PaymentScheduleTool stages={stages} fees={fees} other={other} />
      </div>
      <ToolCta />
      <div className="mt-8 max-w-3xl"><DisclaimerNote text={EDUCATIONAL_DISCLAIMER} /></div>
    </Container>
  );
}
