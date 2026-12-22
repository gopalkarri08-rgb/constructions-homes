import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, CloudSnow, DollarSign, Gauge, ShieldAlert, Waves, Wind } from "lucide-react";
import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import { btnPrimary, btnSecondary, card, Eyebrow } from "@/components/ui";
import { describeRegionCost, NATIONAL, regionCost } from "@/content/costs";
import { getGuide } from "@/content/guides";
import { FROST_BY_ZONE, STATE_FROST } from "@/data/frost";
import { guidesForState } from "@/data/guide-states";
import { publicStages } from "@/data/stages-public";
import { stateCountyStats, stateFromSlug, stateSlug } from "@/data/state-facts";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";
import { US_STATES } from "@/lib/project-options";
import { stateRules } from "@/lib/state-rules";
import { STATUTORY_WAIVERS } from "@/data/lien-waivers";
import { LIEN_CHECKED, STATE_LIEN_RULES } from "@/data/state-lien-rules";

export function generateStaticParams() {
  return US_STATES.map((name) => ({ state: stateSlug(name) }));
}

export async function generateMetadata({ params }) {
  const { state: slug } = await params;
  const state = stateFromSlug(slug);
  if (!state) return pageMeta({ title: "Building by state", description: "State building notes.", path: `/build-in/${slug}` });
  return pageMeta({
    title: `Building a house in ${state === "District of Columbia" ? "the District of Columbia" : state}: what to check, stage by stage`,
    description: `Building or renovating a house in ${state}? The building and energy code in force, climate zones, frost depth, radon, lien and payment rules, typical costs, and what to check at each stage before it is covered up.`,
    path: `/build-in/${slug}`,
  });
}

function frostText(state, zoneList) {
  if (STATE_FROST[state]) return STATE_FROST[state];
  if (!zoneList.length) return "Set by your local building department";
  const low = FROST_BY_ZONE[zoneList[0]]?.range;
  const high = FROST_BY_ZONE[zoneList[zoneList.length - 1]]?.range;
  return low === high ? `${low} is typical` : `From ${low} in zone ${zoneList[0]} to ${high} in zone ${zoneList[zoneList.length - 1]}`;
}

function radonText(stats) {
  const { radon, radonKnown } = stats;
  if (!radonKnown) return { short: "Not mapped by EPA", long: "The EPA radon map does not rate counties here. Radon still varies house by house, so a test after move-in is cheap insurance." };
  if (radon[1] / radonKnown >= 0.5) {
    return {
      short: `${radon[1]} of ${radonKnown} counties in EPA zone 1`,
      long: `Most counties are in EPA radon zone 1, the highest predicted level. Ask your builder for a passive radon pipe (radon-resistant construction) under the slab, and test after move-in.`,
    };
  }
  if (radon[1] > 0) {
    return {
      short: `${radon[1]} of ${radonKnown} counties in EPA zone 1`,
      long: `Radon varies across the state: ${radon[1]} counties are in EPA zone 1 (highest), ${radon[2]} in zone 2 and ${radon[3]} in zone 3. Your ZIP code tells you which applies to your lot.`,
    };
  }
  if (radon[2] > 0) {
    return { short: `${radon[2]} of ${radonKnown} counties in EPA zone 2`, long: `No counties are in the highest EPA zone, but ${radon[2]} are in zone 2 (moderate). A radon test after move-in costs little.` };
  }
  return { short: "EPA zone 3 (lower)", long: "Counties here are in EPA zone 3, the lowest predicted level. Radon still varies house by house, so a test after move-in is worth it." };
}

export default async function StatePage({ params }) {
  const { state: slug } = await params;
  const state = stateFromSlug(slug);
  if (!state) notFound();
  const stateLabel = state === "District of Columbia" ? "the District of Columbia" : state;
  const rules = await stateRules(state);
  const stats = stateCountyStats(state);
  const cost = regionCost(state);
  const radon = radonText(stats);
  const zoneList = stats.zoneList.length ? stats.zoneList.join(", ") : rules?.climate_zones || "—";
  const noStateCode = /no statewide|no single statewide|each city or county|home rule/i.test(rules?.residential_code || "");
  const coastal = stats.coastalCounties.length > 0 || /hurricane|coastal|windstorm/i.test(rules?.notes || "");
  const deepFrost = stats.zoneList.some((z) => z >= 6);

  const highRadon = stats.radonKnown > 0 && stats.radon[1] / stats.radonKnown >= 0.5;
  const stateGuides = guidesForState(state, { deepFrost, highRadon, noStateCode }).map(getGuide).filter(Boolean);

  const watch = [
    rules?.notes,
    noStateCode
      ? `There is no single statewide residential code here, so some rural areas have no inspections at all. Where that is true, private phase inspections at the foundation, frame and pre-drywall stages matter more.`
      : null,
    coastal
      ? `Coastal areas have wind and flood rules: roof-to-wall straps or clips, rated windows or shutters, and elevation in flood zones.${stats.coastalCounties.length ? ` Counties with coastal wind rules include ${stats.coastalCounties.slice(0, 6).join(", ")}${stats.coastalCounties.length > 6 ? " and others" : ""}.` : ""}`
      : null,
    deepFrost ? `Footings must sit below the frost line, which is deep in the colder parts of the state. Ask to see the footing depth before concrete is poured.` : null,
    radon.long,
  ].filter(Boolean);

  const facts = [
    { icon: Building2, label: "Residential building code", value: rules?.residential_code || "Set by your city or county" },
    { icon: Gauge, label: "Energy code", value: rules?.energy_code || "Set by your city or county" },
    { icon: CloudSnow, label: "Climate zones", value: `Zone${stats.zoneList.length > 1 ? "s" : ""} ${zoneList}${stats.counties ? ` across ${stats.counties} counties` : ""}` },
    { icon: CloudSnow, label: "Frost depth for footings", value: frostText(state, stats.zoneList) },
    { icon: ShieldAlert, label: "Radon", value: radon.short },
    { icon: DollarSign, label: "Typical custom-home cost", value: `${describeRegionCost(cost)} per sq ft before land (${cost.division} median)` },
  ];

  const lien = STATE_LIEN_RULES[state];
  const waiver = STATUTORY_WAIVERS[state];
  const waiverText = waiver
    ? `${state} is one of the few states that sets the lien waiver form in law (${waiver.cite}). ${waiver.note} Before each draw, collect a conditional waiver from your builder for the amount you are about to pay, and unconditional waivers for the previous draw from the builder and any sub or supplier who has notified you.`
    : `${state} does not prescribe a lien waiver form, so wording varies from builder to builder. Read each one for the amount, the property address and the date through which it applies. Before each draw, collect a conditional waiver from your builder for the amount you are about to pay, and unconditional waivers for the previous draw from the builder and any sub or supplier who has notified you.`;

  const faq = [
    {
      q: `What building code does ${state} use for houses?`,
      a: `${rules?.residential_code || "Each city or county sets its own code."} For energy: ${rules?.energy_code || "set locally"}. Your city or county can add amendments, so the building department has the final word.`,
    },
    { q: `How deep do footings need to be in ${state}?`, a: `Below the local frost line. ${frostText(state, stats.zoneList)}. Your building department publishes the exact depth.` },
    { q: `Is radon a concern when building in ${state}?`, a: radon.long },
    {
      q: `How much does it cost to build a custom home in ${state}?`,
      a: `The median for contractor-built custom homes in the ${cost.division} region was ${describeRegionCost(cost)} per square foot, not counting land (NAHB analysis of Census data for homes started in 2024). A typical custom home takes about ${NATIONAL.customMonths} months from permit to move-in.`,
    },
    ...(lien
      ? [
          {
            q: `Can a subcontractor put a lien on my house in ${state}?`,
            a: `${lien.notice} ${lien.deadline} ${lien.home}`,
          },
        ]
      : []),
    {
      q: `Do I still need my own checks if ${state} inspects my house?`,
      a: `City inspections check the code minimum at a few fixed points. They do not check that the work matches your plans and contract, the finish quality, allowances, or whether a payment has been earned. That part is up to you or an independent inspector.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-12 sm:py-16">
          <Link href="/build-in" className="text-sm text-cream-dim hover:text-cream">← All states</Link>
          <Eyebrow className="mt-5">{state}</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
            Building a house in {stateLabel}: what to check, stage by stage
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream-dim">
            The code in force, climate and soil, radon, typical costs, lien and payment rules, and the checks that matter at each stage before the walls close.
            For a new custom home, an addition or a major renovation in {state}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className={btnPrimary}>Start free</Link>
            <Link href="/before-you-sign" className={btnSecondary}>Free contract checklist</Link>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <h2 className="font-display text-2xl font-bold text-cream">{state} at a glance</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className={`${card} p-5`}>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-cream-dim">
                <Icon className="h-4 w-4 text-gold" aria-hidden /> {label}
              </p>
              <p className="mt-2 text-[0.95rem] leading-6 text-cream">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-cream-dim">
          Sources: ICC code adoption chart and US DOE energy code status
          {rules?.source_url ? (
            <>
              {" "}(<a href={rules.source_url} target="_blank" rel="noreferrer" className="underline">{state} status</a>)
            </>
          ) : null}
          ; US DOE/PNNL climate zones by county; US EPA map of radon zones; NAHB cost data. Codes change: confirm with your building department.
        </p>

        <h2 className="mt-14 font-display text-2xl font-bold text-cream">What to watch for in {state}</h2>
        <ul className="mt-5 max-w-3xl space-y-3">
          {watch.map((line) => (
            <li key={line} className="flex gap-3 text-[0.95rem] leading-7 text-cream">
              {/hurricane|coastal|wind/i.test(line) ? <Wind className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> : /flood/i.test(line) ? <Waves className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> : <ShieldAlert className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden />}
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-display text-2xl font-bold text-cream">The stages, and what the inspector checks</h2>
        <p className="mt-3 max-w-2xl text-cream-dim">
          In {state}, as everywhere, the city inspector checks the code minimum. Each stage below also has checks nobody makes for you: that the work matches the plans,
          the finish quality, and whether the payment for that stage has been earned.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {publicStages.map((stage) => (
            <li key={stage.slug}>
              <Link href={`/stage/${stage.slug}`} className={`${card} flex items-start justify-between gap-3 p-4 hover:border-cream/30`}>
                <span>
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-gold">Stage {stage.id}</span>
                  <span className="mt-1 block font-semibold text-cream">{stage.title}</span>
                  <span className="mt-1 block text-sm text-cream-dim">
                    {stage.inspection ? `${stage.inspection}, ` : ""}about {stage.costShare}% of the build cost
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <h2 className="mt-14 font-display text-2xl font-bold text-cream">Before you sign with a builder in {state}</h2>
        <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 text-[0.95rem] leading-7 text-cream">
          <li>Look the builder up on the state or local contractor licensing board, and match the exact business name and license number to the contract.</li>
          <li>Get insurance certificates sent to you by the insurance agent, naming you as certificate holder.</li>
          <li>
            Tie every payment to finished, inspected work, and get a lien waiver with each one. Every state has mechanics lien laws, so an unpaid sub or supplier can file a lien on your house.
          </li>
          <li>Ask who pulls the permits. The builder, not you, should be the permit holder.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/before-you-sign" className={btnSecondary}>Free bid and contract checklist</Link>
          <Link href="/tools/payment-schedule" className={btnSecondary}>Check a payment schedule</Link>
        </div>

        {lien ? (
          <>
            <h2 id="liens" className="mt-14 font-display text-2xl font-bold text-cream">Liens and paying your builder in {stateLabel}</h2>
            <div className="mt-5 max-w-3xl space-y-4 text-[0.95rem] leading-7 text-cream">
              <p>
                In every state, a sub or supplier your builder fails to pay can put a mechanics lien on your house, even if you already paid the builder for that work.
                What changes from state to state is whether they have to warn you first, how long they have to file, and which protections you get as a homeowner.
              </p>
              <p><span className="font-semibold">Notices you may receive.</span> {lien.notice}</p>
              <p><span className="font-semibold">How long a lien can be filed.</span> {lien.deadline}</p>
              <p><span className="font-semibold">What protects you as a homeowner.</span> {lien.home}</p>
              <p><span className="font-semibold">Lien waivers with each draw.</span> {waiverText}</p>
              <p className="text-sm text-cream-dim">
                Source: {lien.cite}, summarized in plain English and checked {LIEN_CHECKED}. Deadlines depend on your facts and the law changes, so confirm with the statute or a local construction attorney before relying on a date.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/lien-waivers" className={btnSecondary}>How lien waivers work</Link>
              <Link href="/guides/construction-draw-schedule" className={btnSecondary}>Construction draw schedule guide</Link>
            </div>
          </>
        ) : null}

        <h2 className="mt-14 font-display text-2xl font-bold text-cream">Guides to read before you build in {stateLabel}</h2>
        <ul className="mt-5 max-w-3xl divide-y divide-line border-y border-line">
          {stateGuides.map((guide) => (
            <li key={guide.slug} className="py-3">
              <Link href={`/guides/${guide.slug}`} className="font-semibold text-cream underline decoration-line underline-offset-4 hover:decoration-gold">
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-display text-2xl font-bold text-cream">Questions</h2>
        <div className="mt-5 max-w-3xl divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer list-none font-semibold text-cream">{item.q}</summary>
              <p className="mt-2 text-[0.95rem] leading-7 text-cream-dim">{item.a}</p>
            </details>
          ))}
        </div>

        <section className={`${card} mt-14 p-6 sm:p-8`}>
          <h2 className="font-display text-2xl font-bold text-cream">Tell us about your house</h2>
          <p className="mt-2 max-w-2xl text-cream-dim">
            Add your ZIP code and the checklist shapes itself to your county: climate zone, radon, earthquake and wind rules, and the code your city uses.
            The Framing stage is free.
          </p>
          <Link href="/signup" className={`${btnPrimary} mt-5`}>Start free</Link>
        </section>

        <div className="mt-10 max-w-3xl">
          <DisclaimerNote text={EDUCATIONAL_DISCLAIMER} />
        </div>
      </Container>
    </>
  );
}
