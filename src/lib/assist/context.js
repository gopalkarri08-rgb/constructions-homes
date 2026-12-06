import "server-only";
import { getStageContent, getSubStage } from "@/content";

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
