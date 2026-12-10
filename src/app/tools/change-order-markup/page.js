import Link from "next/link";
import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import MarkupTool from "@/components/tools/MarkupTool";
import ToolCta from "@/components/tools/ToolCta";
import { Eyebrow } from "@/components/ui";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Is this change-order markup normal? Free calculator",
  description:
    "Enter what a change costs the builder and what you are being charged. See the markup, the builder's margin, and how it compares with common ranges and your contract.",
  path: "/tools/change-order-markup",
});

export default function MarkupPage() {
  return (
    <Container className="py-12 sm:py-16">
      <Link href="/tools" className="text-sm text-cream-dim hover:text-cream">← Free tools</Link>
      <Eyebrow className="mt-5">Free tool</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">Is this change-order markup normal?</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-dim">
        Most budget overruns arrive as change orders. Builders add overhead and profit on top of what the change costs them; that is fair. The question is how much, and whether it matches your contract.
      </p>
      <div className="mt-10">
        <MarkupTool />
      </div>
      <p className="mt-6 max-w-3xl text-xs leading-5 text-cream-dim">
        Ranges are a rough guide from published contractor pricing guides: new-construction change orders commonly carry about 15–25% overhead and profit on direct cost,
        and remodelers often price 20–35% or more. The best benchmark is the rate written in your own contract.
      </p>
      <ToolCta />
      <div className="mt-8 max-w-3xl"><DisclaimerNote text={EDUCATIONAL_DISCLAIMER} /></div>
    </Container>
  );
}
