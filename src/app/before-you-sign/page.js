import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import LocalTick from "@/components/LocalTick";
import PrintButton from "@/components/PrintButton";
import { Badge, btnPrimary, btnSecondary, card, Eyebrow } from "@/components/ui";
import { beforeYouSign } from "@/content/before-you-sign";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Before you sign: free builder bid and contract checklist",
  description:
    "A free checklist for US homeowners comparing custom-home builder bids and reviewing the construction contract: allowances, payment schedule, lien waivers, change orders and warranty.",
  path: "/before-you-sign",
});

export default function BeforeYouSignPage() {
  const total = beforeYouSign.reduce((sum, section) => sum + section.items.length, 0);

  return (
    <>
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-14 sm:py-20">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>Stage 0 · Before construction</Eyebrow>
            <Badge tone="free">Free</Badge>
          </div>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold tracking-[-0.03em] text-cream sm:text-5xl">
            Before you sign: the builder bid and contract checklist
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream-dim">
            Most money is lost before the first shovel goes in: in a bid that left things
            out, an allowance that was too low, or a payment schedule that runs ahead of the
            work. Go through these {total} checks before you sign.
          </p>
          <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
            <PrintButton className={btnSecondary} />
            <Link href="/stage/framing" className={btnPrimary}>
              Next: see a full stage guide free
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="no-print mt-4 text-sm text-cream-dim">Your ticks are saved on this device.</p>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-[15rem_1fr] lg:py-16">
        <nav aria-label="Sections" className="no-print hidden lg:block">
          <ol className="sticky top-24 space-y-1 text-sm">
            {beforeYouSign.map((section, index) => (
              <li key={section.slug}>
                <a href={`#${section.slug}`} className="flex gap-3 rounded-md px-3 py-2 text-cream-dim hover:bg-panel hover:text-cream">
                  <span className="tabular-nums text-gold">{index + 1}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-8">
          {beforeYouSign.map((section, index) => (
            <section key={section.slug} id={section.slug} className={`${card} scroll-mt-24 p-6 sm:p-8`}>
              <p className="text-sm font-semibold tabular-nums text-gold">Part {index + 1}</p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-cream">{section.title}</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-cream-dim">{section.intro}</p>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {section.items.map((item) => (
                  <li key={item.title} className="flex gap-4 py-4">
                    <LocalTick storageKey={`bys:${section.slug}:${item.title}`} label={item.title} />
                    <div>
                      <p className="font-semibold text-cream">{item.title}</p>
                      <p className="mt-1 text-[0.95rem] leading-7 text-cream-dim">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg bg-[#b91c1c]/5 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#b91c1c]">
                  <AlertTriangle className="h-4 w-4" aria-hidden />
                  Red flags
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-6 text-cream">
                  {section.redFlags.map((flag) => (
                    <li key={flag}>• {flag}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          <p className="text-sm leading-6 text-cream-dim">
            Licensing, deposit limits and lien rules differ by state. Have a construction
            attorney review the contract before you sign. {EDUCATIONAL_DISCLAIMER}
          </p>
        </div>
      </Container>
    </>
  );
}
