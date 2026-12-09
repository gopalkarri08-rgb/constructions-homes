import "server-only";
import { redirect } from "next/navigation";
import { stageFor } from "@/content";
import { publicStages } from "@/data/stages-public";
import { hasPaidAccess, membershipCoversStage } from "@/lib/access";
import { getAllProgressData, progressFor } from "@/lib/checks";
import { getProject } from "@/lib/project";
import { getViewer } from "@/lib/session";
import { requireCurrentTerms } from "@/lib/terms-gate";
import { projectStages } from "@/lib/build-profile";

/** Loads the signed-in viewer for a member page, or sends them to log in. */
export async function requireMember(path) {
  const viewer = await getViewer();
  if (!viewer.configured) return { viewer, paid: false, ready: false };
  if (!viewer.user) redirect(`/login?next=${encodeURIComponent(path)}`);
  requireCurrentTerms(viewer, path);
  return { viewer, paid: hasPaidAccess(viewer.memberships), ready: true };
}

/** Progress per stage plus the unchecked items, for trackers and the report. */
export async function stageProgress(viewer) {
  const [data, { project }] = await Promise.all([getAllProgressData(viewer.user.id), getProject(viewer.user.id)]);
  const included = new Set(projectStages(project).filter((entry) => entry.included).map((entry) => entry.slug));
  return publicStages.map((stage) => {
    const tree = stageFor(stage.slug, project);
    const keys = data.checks.get(stage.slug) ?? new Set();
    const skipped = data.skips.get(stage.slug) ?? new Set();
    const progress = progressFor(tree.subStages, keys, skipped);
    const open = [];
    for (const step of tree.subStages) {
      if (step.optional && skipped.has(step.slug)) continue;
      for (const item of step.items) {
        if (!keys.has(`${step.slug}/${item.slug}`)) open.push({ step: step.title, title: item.title });
      }
    }
    return {
      ...stage,
      tree,
      open,
      done: progress.done,
      total: progress.total,
      covered: membershipCoversStage(viewer.memberships, stage.slug),
      included: !project || included.has(stage.slug),
    };
  });
}
