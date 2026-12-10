import Link from "next/link";
import { ArrowRight, Calculator, Percent, Receipt } from "lucide-react";
import Container from "@/components/Container";
import { card, SectionTitle } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Free calculators for building or renovating a house",
  description: "Check a builder's payment schedule, a change-order markup, and your contract allowances. Free, no account needed.",
  path: "/tools",
});

const TOOLS = [
  { href: "/tools/payment-schedule", icon: Receipt, title: "Is my payment schedule front-loaded?", text: "See how much you will have paid against how much is built, at every payment." },
  { href: "/tools/change-order-markup", icon: Percent, title: "Is this change-order markup normal?", text: "Work out the markup and margin on a change, and compare it with your contract." },
  { href: "/tools/allowances", icon: Calculator, title: "Are my allowances too low?", text: "Compare cabinet, counter, flooring, window and appliance allowances with typical prices." },
];

export default function ToolsPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionTitle as="h1" eyebrow="Free tools" title="Check the numbers before you sign" lede="Three quick checks on a builder's contract. Free, and no account needed." />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {TOOLS.map(({ href, icon: Icon, title, text }) => (
          <Link key={href} href={href} className={`${card} flex flex-col p-6 hover:border-cream/30`}>
            <Icon className="h-6 w-6 text-gold" aria-hidden />
            <h2 className="mt-4 font-display text-xl font-bold text-cream">{title}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-cream-dim">{text}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold">Open <ArrowRight className="h-4 w-4" aria-hidden /></span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
