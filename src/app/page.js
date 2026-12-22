import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, Check, HardHat, X } from "lucide-react";
import Container from "@/components/Container";
import PlanCards from "@/components/PlanCards";
import { Badge, btnPrimary, btnSecondary, card, SectionTitle } from "@/components/ui";
import { getStageContent } from "@/content";
import { getGuide, guides } from "@/content/guides";
import { publicStages } from "@/data/stages-public";
import { stateSlug } from "@/data/state-facts";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { US_STATES } from "@/lib/project-options";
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
    badge: "free online, PDF by email",
  },
  {
    title: "The full Framing stage",
    text: "Every check, red flag and question for framing, exactly as members see it, with progress tracking.",
    href: "/stage/framing",
    cta: "Read Framing free",
    badge: "free account",
  },
  {
    title: "A sample project and a printable pre-drywall checklist",
    text: "See how a tracked build looks, with draws tied to inspections and lien waivers, then print the walkthrough list for your own site visit.",
    href: "/sample-project",
    cta: "View the sample",
    badge: "free, no account",
  },
  {
    title: "Every stage explained",
    text: "What happens in each of the eight stages, why it matters, how long it takes and which inspection applies.",
    href: "/stages",
    cta: "See all stages",
    badge: "free, no account",
  },
];

const homeGuides = [
  "how-much-deposit-should-a-builder-ask-for",
  "building-a-house-outside-city-limits-texas",
  "electrical-rough-in-checklist",
  "how-deep-should-footings-be",
  "foundation-inspection-checklist",
  "pre-drywall-walkthrough-checklist",
  "construction-draw-schedule",
  "do-i-need-a-private-inspector",
  "buying-new-construction-from-builder-inspections",
  "kitchen-remodel-checklist",
]
  .map(getGuide)
  .filter(Boolean);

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
            <h1 className=" text-balance font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-cream sm:text-6xl">
              Check your house is built right, before the walls close.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream-dim">
              Stage-by-stage checklists for US homeowners who hired a builder, whether you are building new, renovating or adding on. Know what
              to look at on site, what to ask your builder, and when to hold a payment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={signedIn ? "/dashboard" : "/signup"} className={btnPrimary}>
                {signedIn ? "Go to my build" : "Start free"}
              </Link>
              <Link href="/before-you-sign" className={btnSecondary}>
                Free contract checklist
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-dim">
              {["No card needed", "One price, no subscription", "Works on your phone on site"].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#15803d]" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <figure className={`${card} overflow-hidden shadow-xl`}>
            <div className="flex items-center justify-between border-b border-line bg-panel/60 px-5 py-3">
              <figcaption className="text-sm font-semibold text-cream">Stage 2: Framing</figcaption>
              <Badge tone="free">Free sample</Badge>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-sm font-semibold text-cream-dim">Check before it is covered</p>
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
                <p className="flex items-center gap-2 text-sm font-semibold text-[#b91c1c]">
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
          <SectionTitle id="free-title" title="Useful before you pay a cent." lede="You can use all of this today, whether or not you ever buy a plan." />
          <ul className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
            {freeThings.map((item) => (
              <li key={item.title} className="py-5">
                <Link href={item.href} className="font-display text-lg font-bold text-cream underline decoration-line underline-offset-4 hover:decoration-gold">
                  {item.title}
                </Link>
                <span className="ml-2 text-sm text-cream-dim">({item.badge})</span>
                <p className="mt-1.5 text-[0.95rem] leading-7 text-cream-dim">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Money */}
      <section className="border-y border-line bg-ink-soft" aria-labelledby="money-title">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionTitle
            id="money-title"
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
          <div className="max-w-3xl">
            <h2 id="how-title" className="text-balance font-display text-3xl font-bold tracking-[-0.025em] text-cream sm:text-4xl">How it works</h2>
            <div className="mt-5 space-y-4 text-lg leading-8 text-cream-dim">
              <p>
                You start by telling us about the house: whether it is a new build, renovation or addition, the foundation, the size, your ZIP code and your budget.
                The checklists then adjust to your county&apos;s climate, soil and code, and to your state&apos;s lien and payment rules.
              </p>
              <p>
                From there you open the stage you are in. Each one is a page of short checks you can tick on your phone while you walk the site, with the red flags
                that should make you pause a payment and the exact questions to put to your builder. You can see it all on a{" "}
                <Link href="/sample-project" className="font-semibold text-gold underline underline-offset-4">sample project</Link> before you sign up.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Stages */}
      <section aria-labelledby="stages-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle id="stages-title" title="From contract to keys, in build order." />
          <ol className="mt-8 grid max-w-4xl gap-x-10 sm:grid-cols-2">
            <li className="border-b border-line py-3">
              <Link href="/before-you-sign" className="text-cream hover:text-gold">
                <span className="tabular-nums text-cream-dim">0.</span> Before you sign <span className="text-sm text-[#15803d]">(free)</span>
              </Link>
            </li>
            {publicStages.map((stage) => (
              <li key={stage.slug} className="border-b border-line py-3">
                <Link href={`/stage/${stage.slug}`} className="text-cream hover:text-gold">
                  <span className="tabular-nums text-cream-dim">{stage.id}.</span> {stage.title}{" "}
                  {stage.free ? <span className="text-sm text-[#15803d]">(free with account)</span> : <span className="text-sm text-cream-dim">({stage.costShare}% of build cost)</span>}
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            <Link href="/stages" className="text-sm font-semibold text-gold underline underline-offset-4">See what happens in every stage</Link>
          </p>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-y border-line bg-ink-soft" aria-labelledby="pricing-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle
            id="pricing-title"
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
          <SectionTitle id="faq-title" title="Common questions" />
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

      {/* Guides and states */}
      <section className="border-t border-line bg-ink-soft" aria-labelledby="guides-title">
        <Container className="py-16 sm:py-20">
          <SectionTitle id="guides-title" title="Free guides for the questions that come up on every build." />
          <ul className="mt-8 grid max-w-5xl gap-x-10 sm:grid-cols-2">
            {homeGuides.map((guide) => (
              <li key={guide.slug} className="border-b border-line py-3">
                <Link href={`/guides/${guide.slug}`} className="text-cream hover:text-gold">{guide.title}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-cream-dim">
            There are {guides.length} in all. <Link href="/guides" className="font-semibold text-gold underline underline-offset-4">Read all the guides</Link>, or go to
            the <Link href="/blog" className="font-semibold text-gold underline underline-offset-4">blog</Link> for longer reads.
          </p>

          <h2 className="mt-16 font-display text-2xl font-bold tracking-[-0.02em] text-cream sm:text-3xl">Building in your state</h2>
          <p className="mt-3 max-w-2xl leading-7 text-cream-dim">
            The building code, climate, frost depth, radon, typical costs, and lien and payment rules where you are building.
          </p>
          <ul className="mt-5 flex max-w-5xl flex-wrap gap-x-6">
            {US_STATES.map((name) => (
              <li key={name}>
                <Link href={`/build-in/${stateSlug(name)}`} className="inline-block py-2 text-[0.95rem] text-cream hover:text-gold">{name}</Link>
              </li>
            ))}
          </ul>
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
          </Link>
        </Container>
      </section>
    </>
  );
}
