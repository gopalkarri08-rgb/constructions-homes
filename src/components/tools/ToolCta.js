import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { btnPrimary, btnSecondary, card } from "@/components/ui";

/** The same closing block on every free tool. */
export default function ToolCta({ title = "Check the work itself, not just the paperwork" }) {
  return (
    <section className={`${card} mt-12 p-6 sm:p-8`}>
      <h2 className="font-display text-2xl font-bold text-cream">{title}</h2>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Stage-by-stage checklists for your house, with what to look at on site, what to ask your builder, and when to hold a payment.
        The Framing stage is free.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/signup" className={btnPrimary}>Start free <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        <Link href="/tools" className={btnSecondary}>More free tools</Link>
      </div>
    </section>
  );
}
