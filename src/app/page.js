import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  FileSignature,
  HardHat,
  Layers,
  MessageSquare,
  X,
} from "lucide-react";
import Container from "@/components/Container";
import PlanCards from "@/components/PlanCards";
import { Badge, btnPrimary, btnSecondary, card, SectionTitle } from "@/components/ui";
import { getStageContent } from "@/content";
import { publicStages } from "@/data/stages-public";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Constructions.homes: check your home is built right, stage by stage",
  description:
    "Stage-by-stage checklists, red flags and questions for US homeowners building, renovating, adding on or buying new. Know what to look at before it is covered up, and when to hold a payment.",
  path: "/",
  absolute: true,
});

const NAHB_TOTAL = 428215;
const HIDDEN = ["site-preparation-foundation", "framing", "mep-rough-in", "insulation-air-sealing"];
const hiddenShare = Math.round(
  publicStages.filter((stage) => HIDDEN.includes(stage.slug)).reduce((sum, stage) => sum + stage.costShare, 0),
);

const freeThings = [
  {
    title: "Before you sign",
    text: "Compare builder bids and check the contract: allowances, payment schedule, lien waivers, change orders.",
    href: "/before-you-sign",
    cta: "Open the checklist",
    badge: "Free online · email for the PDF",
    icon: FileSignature,
  },
  {
    title: "The full Framing stage",
    text: "Every check, red flag and question for framing, exactly as members see it, with progress tracking.",
    href: "/stage/framing",
    cta: "Read Framing free",
    badge: "Free account",
    icon: ClipboardCheck,
  },
  {
    title: "Every stage explained",
    text: "What happens in each of the eight stages, why it matters, how long it takes and which inspection applies.",
    href: "/stages",
    cta: "See all stages",
    badge: "Free, no account",
    icon: Layers,
  },
];

const steps = [
  {
    title: "Tell us about your house",
    text: "Build type, foundation, size, location and budget. The guide highlights what applies to you.",
    icon: BookOpen,
  },
  {
    title: "Open the stage you are in",
    text: "One page per stage. Each step is a short checklist you can tick on your phone while you walk the site.",
    icon: ClipboardCheck,
  },
  {
    title: "Ask before you pay",
    text: "Red flags tell you when to pause a draw. Ready-made questions help you raise it with your builder.",
    icon: MessageSquare,
  },
];

const inspectorDoes = [
  "Checks the code minimum for life safety",
  "A short visit at a few fixed points",
  "Works for the city, not for you",
];
const nobodyChecks = [
  "Whether the work matches your plans and contract",
  "Finish quality, allowances and change orders",
  "Whether a payment draw has actually been earned",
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
    a: "Yes. That is who it is written for. Every check explains what it is and why it matters before telling you what to look for.",
  },
  {
    q: "What is free?",
    a: "The Before-you-sign checklist and the stage overviews are free for everyone. The complete Framing stage is free with an account. No card needed.",
  },
  {
    q: "How much does it cost, and can I get my money back?",
    a: "One stage is $39 for 3 months: buy the stage you are in now, and the next when you get there. All stages is $199 for 18 months, and any stages you already bought come off that price. Both are one-time payments; nothing renews. There is a 7-day money-back guarantee, as long as you have used no more than 2 AI reviews (and, for All stages, ticked off checks in no more than 2 stages).",
  },
];

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const viewer = await getViewer();
  // Logged-in members start on their build, not the marketing page.
  if (viewer.user) redirect("/dashboard");
  const payments = paymentsAvailability();
  const signedIn = false;
  const framing = getStageContent("framing");
  const sampleChecks = framing.brief.checklist.slice(0, 4);
  const sampleFlags = framing.brief.redFlags.slice(0, 2);
  const maxShare = Math.max(...publicStages.map((stage) => stage.costShare));

  return (
    <>
      {params?.account === "deleted" ? (
        <p role="status" className="border-b border-line bg-[#15803d]/5 px-5 py-3 text-center text-sm text-cream">
          Your account and its data have been deleted.
        </p>
      ) : null}
      {/* Hero */}
      <section className="border-b border-line bg-ink-soft">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
          <div>
            <Badge tone="accent">For US new builds, renovations and additions</Badge>
            <h1 className="mt-5 text-balance font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-cream sm:text-6xl">
              Check your house is built right, before the walls close.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream-dim">
              Simple stage-by-stage checklists for homeowners who are not builders. Know what
              to look at on site, what to ask your builder, and when to hold a payment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={signedIn ? "/dashboard" : "/signup"} className={btnPrimary}>
                {signedIn ? "Go to my build" : "Start free"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/before-you-sign" className={btnSecondary}>
                Free contract checklist
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-dim">
              {["No card needed", "Based on the IRC", "Works on your phone on site"].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#15803d]" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <figure className={`${card} overflow-hidden shadow-xl`}>
            <div className="flex items-center justify-between border-b border-line bg-panel/60 px-5 py-3">
              <figcaption className="text-sm font-semibold text-cream">Stage 2 · Framing</figcaption>
              <Badge tone="free">Free sample</Badge>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cream-dim">Check before it is covered</p>
              <ul className="mt-3 space-y-3">
                {sampleChecks.map((line, index) => (
                  <li key={line} className="flex gap-3 text-[0.95rem] leading-6 text-cream">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        index < 2 ? "border-[#15803d] bg-[#15803d] text-white" : "border-cream/30"
                      }`}
                      aria-hidden
                    >
                      {index < 2 ? <Check className="h-3.5 w-3.5" /> : null}
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-lg bg-[#b91c1c]/5 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#b91c1c]">
                  <AlertTriangle className="h-4 w-4" aria-hidden /> Red flags
                </p>
                <ul className="mt-2 space-y-2">
                  {sampleFlags.map((line) => (
                    <li key={line} className="text-[0.95rem] leading-6 text-cream">{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </figure>
        </Container>
      </section>

      {/* Free */}
      <section aria-labelledby="free-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle id="free-title" eyebrow="Start free" title="Useful before you pay a cent." lede="Three things you can use today, whether or not you ever buy a plan." />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {freeThings.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className={`${card} lift flex flex-col p-6`}>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <Badge tone="free">{item.badge}</Badge>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-cream">{item.title}</h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-7 text-cream-dim">{item.text}</p>
                  <Link href={item.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-bright">
                    {item.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Money */}
      <section className="border-y border-line bg-ink-soft" aria-labelledby="money-title">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionTitle
            id="money-title"
            eyebrow="Where the money goes"
            title={`About ${hiddenShare}% of your build (foundation, framing, rough-ins and insulation) gets covered up before you move in.`}
            lede="Foundation, framing, the plumbing, electrical and HVAC rough-ins, and insulation all disappear behind drywall and siding. Once covered, a mistake costs far more to find and fix."
          />
          <div>
            <ol className="space-y-3">
              {publicStages.map((stage) => {
                const hidden = HIDDEN.includes(stage.slug);
                return (
                  <li key={stage.slug} className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-3 sm:grid-cols-[12rem_1fr_4rem]">
                    <span className="truncate text-sm text-cream" title={stage.title}>{stage.title.replace("Site Preparation & Foundation", "Site prep & foundation").replace("Exterior Finishes & Handover", "Exterior & handover")}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-panel" aria-hidden>
                      <span
                        className={`block h-full rounded-full ${hidden ? "bg-gold" : "bg-cream/25"}`}
                        style={{ width: `${(stage.costShare / maxShare) * 100}%` }}
                      />
                    </span>
                    <span className="text-right text-sm font-semibold tabular-nums text-cream">{stage.costShare}%</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-5 flex items-center gap-2 text-xs text-cream-dim">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-gold" aria-hidden /> Hidden behind walls by move-in
            </p>
            <p className="mt-3 text-xs leading-5 text-cream-dim">
              Share of average construction cost for a new US single-family home ({money(NAHB_TOTAL)}, about
              2,650 sq ft). Source: NAHB, Cost of Constructing a Home, 2024. National averages; permits,
              fees and design (about 7.6%) not shown.
            </p>
          </div>
        </Container>
      </section>

      {/* Gap */}
      <section aria-labelledby="gap-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle
            id="gap-title"
            eyebrow="Why it matters"
            title="The inspector checks the code. Nobody checks the rest, unless you do."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className={`${card} p-6`}>
              <p className="flex items-center gap-2 font-display text-lg font-bold text-cream">
                <HardHat className="h-5 w-5 text-cream-dim" aria-hidden /> The city building inspector
              </p>
              <ul className="mt-5 space-y-3">
                {inspectorDoes.map((line) => (
                  <li key={line} className="flex gap-3 text-[0.95rem] text-cream-dim">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-6`}>
              <p className="flex items-center gap-2 font-display text-lg font-bold text-cream">
                <X className="h-5 w-5 text-[#b91c1c]" aria-hidden /> What usually goes unchecked
              </p>
              <ul className="mt-5 space-y-3">
                {nobodyChecks.map((line) => (
                  <li key={line} className="flex gap-3 text-[0.95rem] text-cream">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-[#b91c1c]" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* How */}
      <section id="how" className="scroll-mt-20 border-y border-line bg-ink-soft" aria-labelledby="how-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle id="how-title" eyebrow="How it works" title="Three steps, every stage." center />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="text-center">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-lg bg-cream text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <p className="mt-4 text-sm font-semibold tabular-nums text-gold">Step {index + 1}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-cream">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-[0.95rem] leading-7 text-cream-dim">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Stages */}
      <section aria-labelledby="stages-title">
        <Container className="py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle id="stages-title" eyebrow="What it covers" title="From contract to keys, in build order." />
            <Link href="/stages" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
              See every stage <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <Link href="/before-you-sign" className={`${card} lift flex h-full flex-col p-5`}>
                <span className="text-sm font-semibold text-gold">Stage 0</span>
                <span className="mt-1 font-semibold text-cream">Before you sign</span>
                <span className="mt-3"><Badge tone="free">Free</Badge></span>
              </Link>
            </li>
            {publicStages.map((stage) => (
              <li key={stage.slug}>
                <Link href={`/stage/${stage.slug}`} className={`${card} lift flex h-full flex-col p-5`}>
                  <span className="text-sm font-semibold tabular-nums text-gold">Stage {stage.id}</span>
                  <span className="mt-1 font-semibold text-cream">{stage.title}</span>
                  <span className="mt-3">
                    {stage.free ? <Badge tone="free">Free with account</Badge> : <Badge>{stage.costShare}% of build cost</Badge>}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-y border-line bg-ink-soft" aria-labelledby="pricing-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle
            id="pricing-title"
            eyebrow="Pricing"
            title="Less than the cost of one fix after the drywall is up."
            lede="Start free. Upgrade when you reach the stages you need."
            center
          />
          <div className="mt-12">
            <PlanCards signedIn={signedIn} ordersReady={payments.orders} />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20" aria-labelledby="faq-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
          <SectionTitle id="faq-title" eyebrow="FAQ" title="Common questions" />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex list-none items-start justify-between gap-6 font-semibold text-cream">
                  {item.q}
                  <span className="mt-0.5 text-xl leading-none text-gold transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.95rem] leading-7 text-cream-dim">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-cream">
        <Container className="flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white">Start with the free stage.</h2>
            <p className="mt-2 text-white/75">See exactly what members get before you pay anything.</p>
          </div>
          <Link href={signedIn ? "/stage/framing" : "/signup"} className={btnPrimary}>
            {signedIn ? "Open Framing" : "Create a free account"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Container>
      </section>
    </>
  );
}
