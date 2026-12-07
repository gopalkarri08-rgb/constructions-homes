import Link from "next/link";
import { AlertTriangle, ArrowRight, Cloud } from "lucide-react";
import Container from "@/components/Container";
import LocalTick from "@/components/LocalTick";
import ItemTick from "@/components/guide/ItemTick";
import PdfGate from "@/components/PdfGate";
import SyncLocalTicks from "@/components/SyncLocalTicks";
import { Badge, btnPrimary, btnSecondary, card, Eyebrow } from "@/components/ui";
import { beforeYouSign, BYS_SLUG } from "@/content/before-you-sign";
import { checkKey } from "@/lib/check-key";
import { getStageChecks } from "@/lib/checks";
import { getViewer } from "@/lib/session";
import { redirect } from "next/navigation";
import { hasPaidAccess } from "@/lib/access";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Before you sign: free builder bid and contract checklist",
  description:
    "A free checklist for US homeowners comparing custom-home builder bids and reviewing the construction contract: allowances, payment schedule, lien waivers, change orders and warranty.",
  path: "/before-you-sign",
});

export default async function BeforeYouSignPage() {
  const total = beforeYouSign.reduce((sum, section) => sum + section.items.length, 0);
  const viewer = await getViewer();
  // Signed-in members have the builder check and contract review instead.
  if (viewer.user && hasPaidAccess(viewer.memberships)) redirect("/contract");
  const signedIn = Boolean(viewer.user);
  const checks = signedIn ? await getStageChecks(viewer.user.id, BYS_SLUG) : { ready: false, keys: new Set() };
  const done = checks.keys.size;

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
          <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
            <PdfGate signedIn={signedIn} className={btnSecondary} />
            <Link href="/stage/framing" className={btnPrimary}>
              Next: see a full stage guide free
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          {signedIn ? (
            <p className="no-print mt-5 flex items-center gap-2 text-sm text-cream-dim">
              <Cloud className="h-4 w-4 text-[#15803d]" aria-hidden />
              Progress saved to your account: {done} of {total} checks done.
            </p>
          ) : (
            <div className="no-print mt-6 flex max-w-2xl flex-col gap-3 rounded-xl border border-gold/30 bg-gold/5 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-cream">
                <span className="font-semibold">Save your progress.</span> Ticks stay on this device only. Create a free
                account to keep them and use them on your phone on site.
              </p>
              <Link
                href={`/signup?next=${encodeURIComponent("/before-you-sign")}`}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright"
              >
                Save my progress
              </Link>
            </div>
          )}
          {signedIn ? <SyncLocalTicks stageSlug={BYS_SLUG} endpoint="/api/bys-checks" /> : null}
        </Container>
      </section>

      <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[15rem_1fr] lg:py-16">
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
                  <li key={item.slug} className="flex gap-3 py-4">
                    {signedIn ? (
                      <ItemTick
                        stageSlug={BYS_SLUG}
                        subStageSlug={section.slug}
                        itemSlug={item.slug}
                        initial={checks.keys.has(checkKey(section.slug, item.slug))}
                        label={item.title}
                        endpoint="/api/bys-checks"
                      />
                    ) : (
                      <LocalTick storageKey={`tick:${BYS_SLUG}:${section.slug}:${item.slug}`} label={item.title} />
                    )}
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
