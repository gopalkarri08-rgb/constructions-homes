import "server-only";
import { getStageContent, getSubStage } from "@/content";
import { getProject } from "@/lib/project";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { budgetLabel, buildTypeLabel, foundationLabel, formatUsd } from "@/lib/project-options";

/** Plain-text stage guidance passed to the assistant as reference. */
export function buildContext(stageSlug, subStageSlug, itemSlug) {
  const stage = getStageContent(stageSlug);
  const lines = [];
  const brief = stage.brief;
  lines.push(`Stage: ${stageSlug}`);
  lines.push(`What happens: ${brief.happens}`);
  lines.push(`Best practice: ${brief.best}`);
  lines.push(`Minimum acceptable: ${brief.minimum}`);
  lines.push(`Checklist: ${brief.checklist.join(" | ")}`);
  lines.push(`Red flags: ${brief.redFlags.join(" | ")}`);
  if (subStageSlug) {
    const found = getSubStage(stageSlug, subStageSlug);
    if (found) {
      lines.push(`Step: ${found.subStage.title}. ${found.subStage.summary}`);
      const items = itemSlug
        ? found.subStage.items.filter((entry) => entry.slug === itemSlug)
        : found.subStage.items;
      for (const entry of items) {
        lines.push(
          `Item: ${entry.title}. ${entry.what} Best: ${entry.best} Minimum: ${entry.minimum} ` +
            `How to check: ${entry.howToCheck.join("; ")}. Red flags: ${entry.redFlags.join("; ")}.`,
        );
      }
    }
  }
  return lines.join("\n");
}

/** One block of facts about the member's house, so answers fit their build. */
export function projectContext(project) {
  if (!project) return "";
  const facts = [
    project.construction_type ? `Build type: ${buildTypeLabel(project.construction_type) || project.construction_type}` : "",
    project.city || project.state ? `Location: ${[project.city, project.state].filter(Boolean).join(", ")}` : "",
    project.climate_zone ? `IECC climate zone: ${project.climate_zone}` : "",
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
  return [projectContext(project), state, buildContext(stageSlug, subStageSlug, itemSlug)].filter(Boolean).join("\n\n");
}
