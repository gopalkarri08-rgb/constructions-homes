import { FROST_REFERENCE } from "@/data/frost";
import "server-only";
import { stageFor } from "@/content";
import { buildProfile, IECC_2021_INSULATION } from "@/lib/build-profile";
import { getProject } from "@/lib/project";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { ADDITION_TYPES, budgetLabel, buildTypeLabel, foundationLabel, formatUsd, scopeLabels } from "@/lib/project-options";

/** Plain-text stage guidance passed to the assistant as reference. */
export function buildContext(stageSlug, subStageSlug, itemSlug, project = null) {
  const stage = stageFor(stageSlug, project);
  const lines = [];
  const brief = stage.brief;
  lines.push(`Stage: ${stageSlug}`);
  lines.push(`What happens: ${brief.happens}`);
  lines.push(`Best practice: ${brief.best}`);
  lines.push(`Minimum acceptable: ${brief.minimum}`);
  lines.push(`Checklist: ${brief.checklist.join(" | ")}`);
  lines.push(`Red flags: ${brief.redFlags.join(" | ")}`);
  const numbers = (rows) => rows.map((row) => `${row.label}: ${row.value} (${row.note})`).join("; ");
  if (stage.keyNumbers?.length) lines.push(`Key numbers for this house: ${numbers(stage.keyNumbers)}`);
  if (stageSlug === "site-preparation-foundation") lines.push(FROST_REFERENCE);
  lines.push("When the homeowner asks how much, how deep, how far apart or how thick, give the number and its source from this reference, then one short note that plans or local code can require more.");
  if (!subStageSlug) {
    lines.push("Checks that apply to this house in this stage:");
    for (const step of stage.subStages) {
      lines.push(`- ${step.title}: ${step.items.map((entry) => entry.title).join("; ")}`);
    }
  }
  if (subStageSlug) {
    const step = stage.subStages.find((entry) => entry.slug === subStageSlug);
    if (step) {
      lines.push(`Step: ${step.title}. ${step.summary}`);
      const items = itemSlug ? step.items.filter((entry) => entry.slug === itemSlug) : step.items;
      for (const entry of items) {
        lines.push(
          `Item: ${entry.title}. ${entry.what} Best: ${entry.best} Minimum: ${entry.minimum} ` +
            `How to check: ${entry.howToCheck.join("; ")}. Red flags: ${entry.redFlags.join("; ")}.` +
            (entry.numbers?.length ? ` Numbers: ${numbers(entry.numbers)}.` : ""),
        );
      }
    }
  }
  return lines.join("\n");
}

function climateLine(project) {
  const profile = buildProfile(project);
  if (!profile) return "";
  const zones = profile.zone ? [profile.zone] : profile.zones;
  if (!zones.length) return "";
  const label = profile.zone
    ? `IECC climate zone: ${profile.zone}${profile.zoneSource === "state" ? " (the whole state is in this zone)" : profile.zoneSource === "county" ? ` (from the county: ${profile.county})` : ""}`
    : `IECC climate zone: not chosen; the state spans zones ${zones.join(", ")}`;
  const targets = zones
    .map((zone) => {
      const t = IECC_2021_INSULATION[zone];
      return `zone ${zone}: ceiling ${t.ceiling}; walls ${t.wall}; floor over unheated space ${t.floor}; basement walls ${t.basement}; slab edge ${t.slab}`;
    })
    .join(" | ");
  return `${label}. 2021 IECC prescriptive insulation minimums (the state may use another edition or amendments; the permit's energy forms govern): ${targets}`;
}

/** One block of facts about the member's house, so answers fit their build. */
export function projectContext(project) {
  if (!project) return "";
  const facts = [
    project.construction_type ? `Build type: ${buildTypeLabel(project.construction_type) || project.construction_type}` : "",
    project.construction_type === "major_renovation"
      ? `Renovation scope: ${Array.isArray(project.scope) && project.scope.length ? scopeLabels(project.scope).join(", ") : "not specified"}. Judge everything against this scope, not a whole new house.`
      : "",
    project.construction_type === "addition" && project.addition_type
      ? `Addition type: ${ADDITION_TYPES.find((a) => a.id === project.addition_type)?.label || project.addition_type}`
      : "",
    project.year_built && project.construction_type !== "new_custom" ? `Existing house built: ${project.year_built}` : "",
    project.occupied === true ? "The owners live in the house during the work." : "",
    project.city || project.state ? `Location: ${[project.city, project.state].filter(Boolean).join(", ")}` : "",
    project.county_name ? `County: ${project.county_name}${project.zip ? ` (ZIP ${project.zip})` : ""}` : "",
    project.radon_zone ? `EPA radon zone for the county: ${project.radon_zone} (1 = highest predicted indoor radon, 3 = lowest)` : "",
    climateLine(project),
    project.foundation_type ? `Foundation: ${foundationLabel(project.foundation_type) || project.foundation_type}` : "",
    project.stories ? `Stories: ${project.stories}` : "",
    project.home_size_sqft ? `Size: about ${project.home_size_sqft} sq ft` : "",
    project.budget_preference ? `Budget level: ${budgetLabel(project.budget_preference) || project.budget_preference}` : "",
    project.budget_usd ? `Budget: ${formatUsd(project.budget_usd)}` : "",
  ].filter(Boolean);
  if (!facts.length) return "";
  return [
    "The homeowner's house:",
    ...facts.map((line) => `- ${line}`),
    "Use these facts when they change the answer (for example climate zone for insulation, foundation type for waterproofing, stories for structure). If the location suggests local rules may differ, say to confirm with the local building department. Do not repeat the facts back unless they matter.",
  ].join("\n");
}

/** State-level reference: climate zones, code facts and local notes. */
export async function stateContext(stateName) {
  if (!stateName || !isSupabaseConfigured()) return "";
  const supabase = await createClient();
  const { data } = await supabase
    .from("state_rules")
    .select("state, residential_code, energy_code, climate_zones, notes")
    .eq("state", stateName)
    .maybeSingle();
  if (!data) return "";
  return [
    `State rules for ${data.state}:`,
    data.climate_zones ? `- IECC climate zones in the state: ${data.climate_zones} (varies by county)` : "",
    data.residential_code ? `- Residential building code: ${data.residential_code}` : "- Residential building code edition: not on file; tell the homeowner to confirm with the local building department.",
    data.energy_code ? `- Residential energy code: ${data.energy_code}` : "- Energy code edition: not on file; confirm locally.",
    data.notes ? `- Local notes: ${data.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Stage guidance plus the member's house and state facts, ready to send to the assistant. */
export async function buildMemberContext(userId, stageSlug, subStageSlug, itemSlug) {
  const { project } = await getProject(userId);
  const state = await stateContext(project?.state);
  return [projectContext(project), state, buildContext(stageSlug, subStageSlug, itemSlug, project)].filter(Boolean).join("\n\n");
}
