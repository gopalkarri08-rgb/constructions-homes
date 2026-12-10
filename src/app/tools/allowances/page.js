import Link from "next/link";
import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import AllowanceTool from "@/components/tools/AllowanceTool";
import ToolCta from "@/components/tools/ToolCta";
import { Eyebrow } from "@/components/ui";
import { extras } from "@/content/products-more";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Are my builder's allowances too low? Free allowance checker",
  description:
    "Compare the allowances in your construction contract for cabinets, countertops, flooring, windows and appliances with typical installed price ranges at three levels.",
  path: "/tools/allowances",
});

/** "$150–$700" → [150, 700]; "about $7,000" → [7000, 7000]. */
function range(text) {
  const nums = [...String(text).matchAll(/\$([\d,.]+)/g)].map((m) => Number(m[1].replace(/,/g, "")));
  if (!nums.length) return [0, 0];
  return [nums[0], nums[1] ?? nums[0]];
}

const PICK = [
  { id: "cabinets", title: "Kitchen and bath cabinets", qtyLabel: "Linear feet of cabinets", defaultQty: 30, perUnit: true },
  { id: "countertops", title: "Countertops", qtyLabel: "Square feet of counter", defaultQty: 55, perUnit: true },
  { id: "flooring", title: "Flooring", qtyLabel: "Square feet of floor", defaultQty: 1800, perUnit: true },
  { id: "windows", title: "Windows", qtyLabel: "Number of windows", defaultQty: 20, perUnit: true },
  { id: "appliances", title: "Kitchen appliances", perUnit: false },
];

export default function AllowancesPage() {
  const items = PICK.filter((p) => extras[p.id]?.price).map((p) => {
    const e = extras[p.id];
    return {
      ...p,
      unit: e.unit,
      source: e.source,
      levels: { economy: range(e.price.economy), standard: range(e.price.standard), premium: range(e.price.premium) },
    };
  });
  return (
    <Container className="py-12 sm:py-16">
      <Link href="/tools" className="text-sm text-cream-dim hover:text-cream">← Free tools</Link>
      <Eyebrow className="mt-5">Free tool</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">Are your allowances too low?</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-dim">
        An allowance is the amount your contract sets aside for something you choose later. A low allowance makes a bid look cheaper, then the difference comes back as an overage.
        Enter the allowances from your contract and the sizes; we show typical installed prices at three levels.
      </p>
      <div className="mt-10">
        <AllowanceTool items={items} />
      </div>
      <p className="mt-6 max-w-3xl text-xs leading-5 text-cream-dim">
        Prices are national installed ranges from the cost guides linked under each item; local prices vary, and new construction can differ from the replacement jobs many guides survey.
        Ask whether each allowance covers the material only, or installation, delivery and tax too, and whether unspent allowance is credited back.
      </p>
      <ToolCta />
      <div className="mt-8 max-w-3xl"><DisclaimerNote text={EDUCATIONAL_DISCLAIMER} /></div>
    </Container>
  );
}
