import Link from "next/link";
import { ArrowRight, Building2, Check, ClipboardCheck, HardHat, ShieldAlert, X } from "lucide-react";
import Container from "@/components/Container";
import GlimpseCard from "@/components/GlimpseCard";
import PlanCards from "@/components/PlanCards";
import { getStageContent } from "@/content";
import { publicStages } from "@/data/stages-public";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Constructions.homes: check your custom home is built right, stage by stage",
  description:
    "Stage-by-stage checklists, red flags and questions for US homeowners building a custom home. Know what to look at before it is covered up, and when to hold a payment.",
  path: "/",
  absolute: true,
});

const NAHB_TOTAL = 428215;

const hiddenShare = publicStages
  .filter((stage) =>
    ["site-preparation-foundation", "framing", "mep-rough-in", "insulation-air-sealing"].includes(
      stage.slug,
    ),
  )
  .reduce((sum, stage) => sum + stage.costShare, 0);

const steps = [
  {
    title: "Open the stage you are in",
    text: "Each stage explains what should happen, the best-practice target, and the minimum you should accept.",
    icon: Building2,
  },
  {
    title: "Walk the site with the checklist",
    text: "Tick items on your phone while the work is still visible. Your progress is saved to your project.",
    icon: ClipboardCheck,
  },
  {
    title: "Ask before you pay the next draw",
    text: "Red flags tell you when to pause. Ready-made questions help you raise it with your builder politely.",
    icon: ShieldAlert,
  },
];

const inspectorDoes = [
  "Checks the code minimum for life safety",
  "Short visits at a few fixed points",
  "Works for the city, not for you",
];

const inspectorSkips = [
  "Whether the work matches your plans and contract",
  "Finish quality, allowances and change orders",
  "Whether a payment draw is actually earned",
];

const faqs = [
  {
    q: "Is this a replacement for a home inspector or the city inspector?",
    a: "No. City inspections are required by law, and a private phase inspector is worth hiring if you can. This guide covers the weeks in between, when you are on site and they are not, and helps you know what to ask them.",
  },
  {
    q: "Does it apply in my state?",
    a: "The guide follows standard US wood-frame construction under the International Residential Code (IRC), which most states adopt in some form. Local amendments vary, so we point out where to check with your building department.",
  },
  {
    q: "I am not a builder. Will I understand it?",
    a: "Yes. That is who it is written for. Every item explains what it is and why it matters before telling you what to look for.",
  },
  {
    q: "What does the free account include?",
    a: "The complete Framing stage: every checklist item, red flag and question, exactly as members see it. No card needed.",
  },
  {
    q: "Can I cancel?",
    a: "Monthly can be cancelled any time and stays open until the end of the period you paid for. The Project Pass and stage plans are one-time payments that do not renew.",
  },
];

function freeStageHref(signedIn) {
  return signedIn ? "/stage/framing" : `/signup?next=${encodeURIComponent("/stage/framing")}`;
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default async function Home() {
  const viewer = await getViewer();
  const payments = paymentsAvailability();
  const signedIn = Boolean(viewer.user);
  const framing = getStageContent("framing");
  const sampleChecks = framing.brief.checklist.slice(0, 4);
  const sampleFlags = framing.brief.redFlags.slice(0, 3);
  const maxShare = Math.max(...publicStages.map((stage) => stage.costShare));

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-24">
          <div>
            <p className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.2em] text-gold">
              <span className="h-px w-8 bg-gold/80" aria-hidden="true" />
              For US custom homes and major renovations
            </p>
            <h1 className="mt-5 text-balance font-display text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.025em] text-cream sm:text-6xl">
              Check your house is built right, before the walls close.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-dim">
              Stage-by-stage checklists, red flags and questions for homeowners who
              are not builders. Know what to look at on site, what to ask, and when
              to hold a payment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={freeStageHref(signedIn)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cream px-7 text-sm font-medium text-ink shadow-lg hover:bg-gold-bright"
              >
                Read the Framing stage free
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="#how"
                className="inline-flex h-12 items-center justify-center rounded-full border border-line px-7 text-sm text-cream hover:border-gold/40"
              >
                How it works
              </Link>
            </div>
            <p className="mt-4 text-sm text-cream-dim">Free account. No card needed.</p>
          </div>

          {/* Sample card: real content from the Framing stage */}
          <figure className="rounded-2xl border border-gold/30 bg-ink-soft p-5 shadow-2xl sm:p-6">
            <figcaption className="flex items-center justify-between gap-3">
              <span className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">
                From the Framing stage
              </span>
              <span className="rounded-full bg-[#9dccb0]/15 px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-[#9dccb0]">
                Free
              </span>
            </figcaption>
            <p className="mt-4 text-sm font-medium text-cream">Check before the frame is covered</p>
            <ul className="mt-3 space-y-2.5">
              {sampleChecks.map((line) => (
                <li key={line} className="flex gap-3 text-[0.95rem] leading-6 text-cream-dim">
                  <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border border-gold/50" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-medium text-[#e7a08f]">Red flags</p>
            <ul className="mt-3 space-y-2.5">
              {sampleFlags.map((line) => (
                <li key={line} className="flex gap-3 text-[0.95rem] leading-6 text-cream-dim">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#e7a08f]" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </figure>
        </Container>
      </section>

      {/* Where the money goes */}
      <section className="border-b border-line" aria-labelledby="money-title">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Where the money goes</p>
          <h2
            id="money-title"
            className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl"
          >
            About {Math.round(hiddenShare)}% of what you pay for gets covered up before you move in.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            Foundation, framing, the plumbing, electrical and HVAC rough-ins, and
            insulation all disappear behind drywall and siding. Once they are
            covered, a mistake costs far more to find and fix.
          </p>
          <ol className="mt-10 space-y-3">
            {publicStages.map((stage) => (
              <li key={stage.slug} className="grid gap-2 sm:grid-cols-[14rem_1fr_7rem] sm:items-center sm:gap-5">
                <span className="text-sm text-cream">{stage.title}</span>
                <span className="h-3 overflow-hidden rounded-full bg-panel" aria-hidden>
                  <span
                    className="block h-full rounded-full bg-gold/80"
                    style={{ width: `${(stage.costShare / maxShare) * 100}%` }}
                  />
                </span>
                <span className="text-sm tabular-nums text-cream-dim sm:text-right">
                  {stage.costShare}% · {money(stage.costUsd)}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-xs leading-5 text-cream-dim">
            Share of average construction cost for a new US single-family home
            ({money(NAHB_TOTAL)} total, about 2,650 sq ft). Source: NAHB, Cost of
            Constructing a Home, 2024. National averages. Your costs will vary by
            region and design. Permits, fees and design (about 7.6%) are not shown.
          </p>
        </Container>
      </section>

      {/* Inspector vs you */}
      <section className="border-b border-line" aria-labelledby="gap-title">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">The gap</p>
          <h2
            id="gap-title"
            className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl"
          >
            The city inspector checks the code. Nobody checks the rest, unless you do.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <section className="rounded-2xl border border-line bg-ink-soft p-6">
              <div className="flex items-center gap-3">
                <HardHat className="h-5 w-5 text-cream-dim" aria-hidden />
                <h3 className="font-display text-2xl text-cream">The building inspector</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {inspectorDoes.map((line) => (
                  <li key={line} className="flex gap-3 text-base leading-6 text-cream-dim">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-cream-dim" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-[#e7a08f]/40 bg-ink-soft p-6">
              <div className="flex items-center gap-3">
                <X className="h-5 w-5 text-[#e7a08f]" aria-hidden />
                <h3 className="font-display text-2xl text-cream">What usually goes unchecked</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {inspectorSkips.map((line) => (
                  <li key={line} className="flex gap-3 text-base leading-6 text-cream">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-[#e7a08f]" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-7 text-cream-dim">
            You are on site every week. This guide tells you what to look at while
            you are there, and what to ask your builder or your inspector.
          </p>
        </Container>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-20 border-b border-line" aria-labelledby="how-title">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">How it works</p>
          <h2
            id="how-title"
            className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl"
          >
            Three steps, every stage.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="rounded-2xl border border-line bg-ink-soft p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm tabular-nums text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-cream-dim">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Stages */}
      <section id="stages" className="scroll-mt-20 border-b border-line">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">The eight stages</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
            In build order, with the inspection at each one.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            Framing is free with an account. The others open with a plan. Notes
            follow standard US wood-frame construction. Local codes vary.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {publicStages.map((stage) => (
              <li key={stage.slug} className="h-full">
                <GlimpseCard stage={stage} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Plans */}
      <section id="plans" className="scroll-mt-20 border-b border-line">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Plans</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
            Less than one fix after the drywall is up.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            The Project Pass covers the whole build. Monthly suits a shorter
            project. Stage-wise opens just the part you are in now.
          </p>
          <div className="mt-10">
            <PlanCards
              signedIn={signedIn}
              ordersReady={payments.orders}
              monthlyReady={payments.monthly}
            />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-b border-line" aria-labelledby="faq-title">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Questions</p>
          <h2
            id="faq-title"
            className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl"
          >
            Common questions
          </h2>
          <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex list-none items-start justify-between gap-6 text-lg text-cream">
                  {item.q}
                  <span className="mt-1 text-gold transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base leading-7 text-cream-dim">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section>
        <Container className="py-16 sm:py-24">
          <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-6xl">
            Start with framing. It is free.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-cream-dim">
            See exactly what members get before you pay anything.
          </p>
          <Link
            href={freeStageHref(signedIn)}
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cream px-7 text-sm font-medium text-ink hover:bg-gold-bright"
          >
            Read the Framing stage
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Container>
      </section>
    </>
  );
}
