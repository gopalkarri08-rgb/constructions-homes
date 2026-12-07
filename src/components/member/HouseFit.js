import Link from "next/link";
import { Gauge, HardHat, Home, ShieldAlert, Wallet } from "lucide-react";
import { card } from "@/components/ui";
import { categoriesForItem } from "@/content/products";
import { INSULATION_SOURCE, IECC_2021_INSULATION } from "@/lib/build-profile";
import { budgetLabel, foundationLabel } from "@/lib/project-options";

/** Why a house-specific check is on this page, in the owner's words. */
function reasonFor(when, profile) {
  if (!when) return null;
  if (when.wind) return profile.wind === "statewide" ? `${profile.state} builds to high-wind rules` : `your lot is under ${profile.state}'s coastal hurricane rules`;
  if (when.seismic) return profile.seismicSdc ? `your ZIP is in earthquake design category ${profile.seismicSdc}` : `earthquakes are a design load in ${profile.state}`;
  if (when.wildfire) return profile.county ? `FEMA rates wildfire risk in ${profile.county} as high` : "your area has high wildfire risk";
  if (when.tornado) return `tornadoes are common in ${profile.state}`;
  if (when.termite) return `termites are common in ${profile.state}`;
  if (when.radon) return profile.county && profile.radonZone === 1 ? `${profile.county} is in the EPA's highest radon zone` : `radon is common in ${profile.state}`;
  if (when.expansive) return `expansive clay is common in ${profile.state}`;
  if (when.minZone && !when.foundation) return "your house is in a cold climate";
  if (when.foundation && profile.foundation) {
    const base = `you are building on a ${foundationLabel(profile.foundation).toLowerCase()}`;
    return when.minZone ? `${base} in a climate that needs it` : base;
  }
  return null;
}

/** "Because your house is X, this stage also has Y." Makes the tailoring visible. */
export function HouseFitNote({ tree }) {
  const profile = tree.profile;
  if (!profile) {
    return (
      <div className={`${card} flex items-start gap-3 p-5`}>
        <Home className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
        <p className="text-sm leading-6 text-cream">
          This is the general checklist.{" "}
          <Link href="/project" className="font-semibold text-gold">Add your house</Link> (state, foundation and city) and we add the
          checks your foundation, climate and local hazards need.
        </p>
      </div>
    );
  }
  const added = [];
  for (const step of tree.subStages) {
    for (const entry of step.items) {
      const reason = reasonFor(entry.when, profile);
      if (reason) added.push({ slug: entry.slug, title: entry.title, reason });
    }
  }
  const asks = [];
  if (profile.askCoastal) {
    asks.push(`Is your lot near the ${profile.state} coast? Tell us and we add the hurricane checks if it is.`);
  }
  if (!profile.county) {
    asks.push("Add your ZIP code and we work out your climate zone, radon, earthquake and wildfire risk, and add the checks that go with them.");
  }
  if (!added.length && !asks.length) return null;
  return (
    <div className={`${card} p-5`}>
      {asks.length ? (
        <div className={added.length ? "mb-4 border-b border-line pb-4" : ""}>
          {asks.map((line) => (
            <p key={line} className="text-sm leading-6 text-cream">
              {line}{" "}
              <Link href="/project" className="font-semibold text-gold">Update your house</Link>
            </p>
          ))}
        </div>
      ) : null}
      {added.length ? (
      <p className="flex items-center gap-2 text-sm font-semibold text-cream">
        <Home className="h-4 w-4 text-gold" aria-hidden /> Added for your house
      </p>
      ) : null}
      <ul className="mt-2 space-y-1.5">
        {added.map((entry) => (
          <li key={entry.slug} className="text-sm leading-6 text-cream">
            <a href={`#item-${entry.slug}`} className="font-medium text-gold hover:underline">{entry.title}</a>
            <span className="text-cream-dim">, because {entry.reason}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-cream-dim">
        Wrong details? <Link href="/project" className="text-gold">Edit your house</Link> and the list updates.
      </p>
    </div>
  );
}

/** Who inspects, where the state leaves it to cities or counties. */
export function inspectionWarning(profile) {
  if (!profile?.state) return null;
  if (profile.inspections === "cities") {
    return {
      title: "Check who inspects your lot",
      text: `In ${profile.state}, counties generally cannot adopt a building code. Inside city limits the city inspects. In an unincorporated area there may be no residential inspections at all. If nobody inspects, hire a private inspector or engineer for phase inspections: before the slab pour, at framing, before drywall, and at the end.`,
    };
  }
  if (profile.inspections === "local") {
    return {
      title: "Check who inspects your lot",
      text: `${profile.state} has no statewide residential building code. Each city or county adopts its own, and some rural areas have none. Call the building department with your address. If nobody inspects, hire a private inspector or engineer for each stage.`,
    };
  }
  return null;
}

export function InspectionNotice({ profile, className = "" }) {
  const warning = inspectionWarning(profile);
  if (!warning) return null;
  return (
    <div className={`rounded-xl border border-[#b45309]/30 bg-[#b45309]/5 p-5 ${className}`}>
      <p className="flex items-center gap-2 text-sm font-semibold text-[#b45309]">
        <ShieldAlert className="h-4 w-4" aria-hidden /> {warning.title}
      </p>
      <p className="mt-1.5 text-sm leading-6 text-cream">{warning.text}</p>
    </div>
  );
}

const ROWS = [
  ["ceiling", "Attic or ceiling"],
  ["wall", "Exterior walls (wood frame)"],
  ["floor", "Floor over an unheated space"],
  ["basement", "Basement walls"],
  ["crawl", "Crawlspace walls"],
  ["slab", "Slab edge"],
];

/** The insulation numbers a first-time owner needs, for their climate zone. */
export function InsulationTargets({ profile, energyCode = null }) {
  if (!profile?.zones?.length && !profile?.zone) {
    return (
      <div className={`${card} flex items-start gap-3 p-5`}>
        <Gauge className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
        <p className="text-sm leading-6 text-cream">
          <Link href="/project" className="font-semibold text-gold">Add your state</Link> to see the insulation levels your climate zone needs.
        </p>
      </div>
    );
  }
  const zones = profile.zone ? [profile.zone] : profile.zones;
  const rows = ROWS.filter(([key]) => {
    if (!profile.foundation) return true;
    if (key === "basement") return profile.foundation === "basement";
    if (key === "crawl") return profile.foundation === "crawlspace";
    if (key === "slab") return profile.foundation === "slab";
    if (key === "floor") return profile.foundation === "crawlspace";
    return true;
  });
  return (
    <section className={`${card} p-6`} aria-labelledby="targets">
      <h2 id="targets" className="flex items-center gap-2 font-display text-lg font-bold text-cream">
        <Gauge className="h-5 w-5 text-gold" aria-hidden /> Insulation to expect in your house
      </h2>
      <p className="mt-1 text-sm leading-6 text-cream-dim">
        {profile.zone
          ? `Climate zone ${profile.zone}${profile.zoneSource === "state" ? ` (all of ${profile.state} is zone ${profile.zone})` : profile.zoneSource === "county" && profile.county ? ` (${profile.county}, from your ZIP)` : ""}. `
          : `${profile.state} spans zones ${zones.join(", ")}. `}
        These are the model-code minimums. Higher R is better; the numbers on your permit&apos;s energy forms are the ones that count.
      </p>
      {energyCode ? (
        <p className="mt-2 rounded-lg bg-panel px-3 py-2 text-sm leading-6 text-cream">
          <span className="font-semibold">{profile.state} energy code:</span> {energyCode}.{" "}
          {/2009|2012|2015|2018/.test(energyCode) && !/2021|2024|2025/.test(energyCode)
            ? "That edition asks for less than the numbers below, so these are a better-than-minimum target. Your permit's energy form shows the legal minimum."
            : /home rule|set by each/i.test(energyCode)
              ? "Your city or county decides; the numbers below are a sound target."
              : ""}
        </p>
      ) : null}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="border-b border-line py-2 pr-3 font-semibold text-cream">Where</th>
              {zones.map((zone) => (
                <th key={zone} className="border-b border-line px-3 py-2 font-semibold text-cream">Zone {zone}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([key, label]) => (
              <tr key={key} className="align-top">
                <td className="border-b border-line py-2 pr-3 text-cream-dim">{label}</td>
                {zones.map((zone) => (
                  <td key={zone} className="border-b border-line px-3 py-2 font-medium text-cream">{IECC_2021_INSULATION[zone][key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!profile.zone && zones.length > 1 ? (
        <p className="mt-3 text-sm leading-6 text-cream">
          Not sure which zone you are in? Your permit&apos;s energy form names it, or{" "}
          <Link href="/project" className="font-semibold text-gold">pick your zone</Link> to see one column.
        </p>
      ) : null}
      <p className="mt-3 text-xs leading-5 text-cream-dim">
        “Board” means rigid foam over the studs (continuous insulation). Source:{" "}
        <a href={INSULATION_SOURCE.url} className="underline" target="_blank" rel="noreferrer">{INSULATION_SOURCE.label}</a>. Your state may use an older edition or its own amendments.
      </p>
    </section>
  );
}

/** One line per material in this stage: what the owner's budget level usually buys. */
export function BudgetPicks({ tree, project }) {
  const seen = new Map();
  for (const step of tree.subStages) {
    for (const entry of step.items) {
      for (const category of categoriesForItem(entry.slug)) {
        if (!seen.has(category.id)) seen.set(category.id, { category, itemSlug: entry.slug });
      }
    }
  }
  if (!seen.size) return null;
  const tier = project?.budget_preference || "";
  const wind = tree.profile?.wind;
  return (
    <section className={`${card} p-6`} aria-labelledby="budget-picks">
      <h2 id="budget-picks" className="flex items-center gap-2 font-display text-lg font-bold text-cream">
        <Wallet className="h-5 w-5 text-gold" aria-hidden />
        {tier ? `What a ${budgetLabel(tier)} budget usually buys here` : "Materials in this stage"}
      </h2>
      {!tier ? (
        <p className="mt-1 text-sm text-cream-dim">
          <Link href="/project" className="font-semibold text-gold">Set your budget level</Link> to see the matching options.
        </p>
      ) : (
        <p className="mt-1 text-sm text-cream-dim">Compare these with what your contract and allowances name. Open a check for all three levels.</p>
      )}
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {[...seen.values()].map(({ category, itemSlug }) => {
          const pick = category.brands.find((brand) => brand.tier === tier);
          return (
            <li key={category.id} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
              <a href={`#item-${itemSlug}`} className="text-sm font-semibold text-cream hover:text-gold">{category.title}</a>
              <div className="text-sm leading-6">
                {pick ? (
                  <>
                    <span className="font-medium text-cream">{pick.name}</span>
                    <span className="text-cream-dim"> · {pick.grade}</span>
                  </>
                ) : (
                  <span className="text-cream-dim">{category.buy}</span>
                )}
                {wind && category.id === "windows" ? (
                  <p className="mt-1 flex gap-1.5 text-[#b45309]">
                    <HardHat className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden />
                    In your wind area, impact rating or approved shutters come before any budget level.
                  </p>
                ) : null}
                {wind && category.id === "roofing" ? (
                  <p className="mt-1 flex gap-1.5 text-[#b45309]">
                    <HardHat className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden />
                    Pick roofing rated for the design wind speed on your permit, installed with the maker&apos;s high-wind nailing.
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Where to find the building department and an independent inspector for this house. */
export function WhoToCall({ project, className = "" }) {
  const place = [project?.county_name || project?.city, project?.state].filter(Boolean).join(", ");
  const search = (words) => `https://www.google.com/search?q=${encodeURIComponent(`${place} ${words}`)}`;
  return (
    <section className={`${card} p-5 ${className}`} aria-labelledby="who-to-call">
      <h2 id="who-to-call" className="font-display text-lg font-bold text-cream">Who to call</h2>
      <ul className="mt-3 space-y-3 text-sm leading-6 text-cream">
        <li>
          <span className="font-semibold">Your building department.</span>{" "}
          {place ? (
            <>
              Search for{" "}
              <a href={search("building permits residential inspections")} target="_blank" rel="noreferrer" className="font-semibold text-gold">
                building permits in {place}
              </a>
              . Ask which inspections your permit needs and how far ahead to book them.
            </>
          ) : (
            <>
              <a href="/project" className="font-semibold text-gold">Add your house</a> and we link to the right search.
            </>
          )}
        </li>
        <li>
          <span className="font-semibold">An independent inspector.</span> Look for someone who does new-construction (phase)
          inspections, ideally with an ICC residential inspector certification (R5 combination).{" "}
          <a href="https://www.nachi.org/certified-inspectors" target="_blank" rel="noreferrer" className="font-semibold text-gold">InterNACHI directory</a>
          {" · "}
          <a href="https://www.homeinspector.org/" target="_blank" rel="noreferrer" className="font-semibold text-gold">ASHI</a>
          {place ? (
            <>
              {" · "}
              <a href={search("new construction phase inspection")} target="_blank" rel="noreferrer" className="font-semibold text-gold">
                phase inspectors near {place}
              </a>
            </>
          ) : null}
        </li>
        <li>
          <span className="font-semibold">A structural engineer</span> for anything the plans or the inspector flag: cracked footings,
          changed beams, or a soils problem. Ask your building department or lender for names.
        </li>
      </ul>
    </section>
  );
}
