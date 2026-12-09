import Link from "next/link";
import DisclaimerNote from "@/components/DisclaimerNote";
import { ArrowLeft, ArrowRight, CalendarClock, ClipboardCheck, HardHat, Lock, PiggyBank } from "lucide-react";
import { stageFor } from "@/content";
import { publicStages } from "@/data/stages-public";
import { EDUCATIONAL_DISCLAIMER, WOOD_FRAME_NOTE } from "@/lib/disclaimer";
import { formatMoney, quote, SELLING } from "@/lib/plans";
import Container from "./Container";
import PlanCards from "./PlanCards";
import { Badge, btnPrimary, btnSecondary, card, Eyebrow } from "./ui";

/**
 * Public, free overview of a stage: what happens, why it matters, timing,
 * inspection and the list of steps. Checklist details stay for entitled users.
 */
export default function StageOverview({ stage, signedIn, ordersReady, monthlyReady, memberships = [] }) {
  // Members who already own single stages see All stages with those stages taken off.
  const allQuote = quote("full_pass", memberships);
  const allPrice = allQuote.ok ? allQuote.amount : SELLING.full_pass.price;
  const tree = stageFor(stage.slug, null);
  const brief = tree.brief;
  const allItems = tree.subStages.flatMap((step) => step.items);
  const itemCount = allItems.length;
  const flagCount = allItems.reduce((sum, item) => sum + (item.redFlags?.length ?? 0), 0);
  const questionCount = allItems.reduce((sum, item) => sum + (item.questions?.length ?? 0), 0);
  const index = publicStages.findIndex((entry) => entry.slug === stage.slug);
  const previous = publicStages[index - 1] ?? null;
  const next = publicStages[index + 1] ?? null;
  const nextHref = `/stage/${stage.slug}`;

  const facts = [
    { icon: HardHat, label: "City inspection", value: stage.inspection },
    { icon: PiggyBank, label: "Share of build cost", value: `About ${stage.costShare}% on average` },
    { icon: ClipboardCheck, label: "In the guide", value: `${itemCount} checks, ${flagCount} red flags, ${questionCount} questions for your builder` },
  ];

  return (
    <>
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-12 sm:py-16">
          <Link href="/stages" className="inline-flex items-center gap-1.5 text-sm text-cream-dim hover:text-cream">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All stages
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Eyebrow>Stage {stage.id} of {publicStages.length}</Eyebrow>
            {stage.free ? <Badge tone="free">Free with an account</Badge> : <Badge>Overview free · checklist in plans</Badge>}
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">{stage.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-cream-dim">{brief.happens}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="rounded-lg border border-line p-4">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-cream-dim">
                    <Icon className="h-4 w-4 text-gold" aria-hidden /> {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-cream">{fact.value}</dd>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1.5fr_1fr] lg:py-16">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl font-bold text-cream">Why this stage matters</h2>
            <ul className="mt-4 space-y-3">
              {brief.why.slice(0, 1).map((line) => (
                <li key={line} className="flex gap-3 text-base leading-7 text-cream">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-cream">
              <CalendarClock className="h-5 w-5 text-gold" aria-hidden /> How long it takes
            </h2>
            <p className="mt-3 text-base leading-7 text-cream-dim">{brief.duration}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-cream">What the guide covers</h2>
            <p className="mt-2 text-sm text-cream-dim">
              {stage.free ? "Create a free account to open every check." : "Each step opens with a plan."}
            </p>
            <div className={`${card} relative mt-4 overflow-hidden`}>
              <ol className="divide-y divide-line">
                {tree.subStages.map((step, stepIndex) => (
                  <li key={step.slug} className="flex items-center gap-4 p-4">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-panel text-xs font-semibold tabular-nums text-cream">
                      {stepIndex + 1}
                    </span>
                    <p className="min-w-0 flex-1 font-semibold text-cream">{step.title}</p>
                    <Lock className="h-4 w-4 shrink-0 text-cream-dim" aria-hidden />
                  </li>
                ))}
              </ol>
              <div className="border-t border-line bg-panel/50 p-4 text-sm text-cream-dim">
                {itemCount} {itemCount === 1 ? "check" : "checks"}, each with best practice, the minimum to accept,
                how to check it, red flags and questions for your builder.
              </div>
            </div>
          </section>

          <DisclaimerNote text={`${WOOD_FRAME_NOTE} ${EDUCATIONAL_DISCLAIMER}`} />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className={`${card} p-6`}>
            {stage.free ? (
              <>
                <p className="font-display text-xl font-bold text-cream">Open the full stage free</p>
                <p className="mt-2 text-sm leading-6 text-cream-dim">
                  Every check, red flag and builder question, with progress saved to your account. No card needed.
                </p>
                <Link href={`/signup?next=${encodeURIComponent(nextHref)}`} className={`${btnPrimary} mt-5 w-full`}>
                  Create free account
                </Link>
                <Link href={`/login?next=${encodeURIComponent(nextHref)}`} className={`${btnSecondary} mt-3 w-full`}>
                  Log in
                </Link>
              </>
            ) : (
              <>
                <p className="font-display text-xl font-bold text-cream">Get the full checklist</p>
                <p className="mt-2 text-sm leading-6 text-cream-dim">
                  Best practice, the minimum to accept, how to check each item, red flags and questions for your builder.
                </p>
                <Link
                  href={signedIn ? `/checkout?plan=stage&stage=${stage.slug}` : `/signup?next=${encodeURIComponent(`/checkout?plan=stage&stage=${stage.slug}`)}`}
                  className={`${btnPrimary} mt-5 w-full`}
                >
                  Get this stage · {formatMoney(SELLING.stage.price)}
                </Link>
                <a href="#plans" className="mt-3 block text-center text-sm font-semibold text-gold">
                  Or open all stages for {formatMoney(allPrice)}
                </a>
                {signedIn ? null : (
                  <Link href="/stage/framing" className={`${btnSecondary} mt-3 w-full`}>
                    Try Framing free first
                  </Link>
                )}
              </>
            )}
          </div>
          <nav className="mt-4 grid gap-2" aria-label="Other stages">
            {previous ? (
              <Link href={`/stage/${previous.slug}`} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-cream-dim hover:bg-panel hover:text-cream">
                <ArrowLeft className="h-4 w-4" aria-hidden /> {previous.title}
              </Link>
            ) : null}
            {next ? (
              <Link href={`/stage/${next.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-cream-dim hover:bg-panel hover:text-cream">
                {next.title} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ) : null}
          </nav>
        </aside>
      </Container>

      {stage.free ? null : (
        <section id="plans" className="scroll-mt-20 border-t border-line bg-ink-soft">
          <Container className="py-14">
            <h2 className="font-display text-3xl font-bold text-cream">Plans</h2>
            <div className="mt-8">
              <PlanCards signedIn={signedIn} ordersReady={ordersReady} showFree={false} stage={{ slug: stage.slug, title: stage.title }} />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
