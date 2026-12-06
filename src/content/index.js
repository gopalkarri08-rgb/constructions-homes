import "server-only";
import { publicStages } from "@/data/stages-public";
import { checkKey } from "@/lib/check-key";
import { applies, buildProfile } from "@/lib/build-profile";
import { itemConditions, localItems, stepPatches } from "./local-checks";
import { itemNumbers, resolveNumbers, stageNumbers } from "./numbers";
import { assertProductMap } from "./products";
import { stage as dryIn } from "./stages/dry-in";
import { stage as drywall } from "./stages/drywall";
import { stage as exterior } from "./stages/exterior-handover";
import { stage as framing } from "./stages/framing";
import { stage as insulation } from "./stages/insulation-air-sealing";
import { stage as finishes } from "./stages/interior-finishes";
import { stage as mep } from "./stages/mep-rough-in";
import { stage as foundation } from "./stages/site-preparation-foundation";

const trees = [foundation, framing, dryIn, mep, insulation, drywall, finishes, exterior];

const bySlug = new Map(trees.map((stage) => [stage.slug, stage]));

// Fold the house-specific checks into the stage trees once, at load.
for (const entry of localItems) {
  const step = bySlug.get(entry.stage)?.subStages.find((candidate) => candidate.slug === entry.sub);
  if (!step) throw new Error(`Local check ${entry.item.slug} points at unknown step ${entry.stage}/${entry.sub}`);
  const at = entry.after ? step.items.findIndex((existing) => existing.slug === entry.after) : -1;
  if (entry.after && at < 0) throw new Error(`Local check ${entry.item.slug}: no item ${entry.after}`);
  step.items.splice(at < 0 ? step.items.length : at + 1, 0, entry.item);
}
for (const tree of trees) {
  for (const step of tree.subStages) {
    Object.assign(step, stepPatches[`${tree.slug}/${step.slug}`] ?? {});
    for (const entry of step.items) {
      if (itemConditions[entry.slug]) entry.when = itemConditions[entry.slug];
    }
  }
}
const allItemSlugs = new Set();

const briefLists = ["why", "checklist", "redFlags", "questions", "materials", "assistantQuestions"];

for (const stage of publicStages) {
  const tree = bySlug.get(stage.slug);
  if (!tree) throw new Error(`Missing content for ${stage.slug}`);
  const brief = tree.brief;
  if (!brief) throw new Error(`Missing stage brief for ${stage.slug}`);
  for (const key of ["happens", "best", "minimum", "duration"]) {
    if (!brief[key] || brief[key].length < 40) throw new Error(`Thin ${key} on ${stage.slug}`);
  }
  for (const key of briefLists) {
    if (!Array.isArray(brief[key]) || brief[key].length < 2) {
      throw new Error(`Missing ${key} on ${stage.slug}`);
    }
  }
  const subSlugs = new Set();
  for (const subStage of tree.subStages) {
    if (subSlugs.has(subStage.slug)) {
      throw new Error(`Duplicate sub-stage ${subStage.slug} in ${stage.slug}`);
    }
    subSlugs.add(subStage.slug);
    if (!Array.isArray(subStage.why) || subStage.why.length < 2 || subStage.why.length > 4) {
      throw new Error(`Step ${subStage.slug} needs 2 to 4 'why' points`);
    }
    const itemSlugs = new Set();
    for (const entry of subStage.items) {
      if (itemSlugs.has(entry.slug)) {
        throw new Error(`Duplicate item ${entry.slug} in ${stage.slug}/${subStage.slug}`);
      }
      itemSlugs.add(entry.slug);
      if (allItemSlugs.has(entry.slug)) {
        throw new Error(`Duplicate item slug ${entry.slug}`);
      }
      allItemSlugs.add(entry.slug);
      for (const key of ["what", "best", "minimum"]) {
        if (!entry[key] || entry[key].length < 20) {
          throw new Error(`Thin ${key} on ${stage.slug}/${subStage.slug}/${entry.slug}`);
        }
      }
      for (const key of ["howToCheck", "redFlags", "questions"]) {
        if (!Array.isArray(entry[key]) || entry[key].length < 1) {
          throw new Error(`Missing ${key} on ${entry.slug}`);
        }
      }
    }
  }
}

assertProductMap(allItemSlugs);
for (const slug of Object.keys(itemNumbers)) {
  if (!allItemSlugs.has(slug)) throw new Error(`Numbers point at unknown item ${slug}`);
}

export function getStageContent(slug) {
  return bySlug.get(slug) ?? null;
}

/**
 * The stage as this house sees it: checks that do not apply are removed, step titles
 * follow the foundation, and step settings follow the house. project may be null.
 */
export function stageFor(slug, project) {
  const tree = getStageContent(slug);
  if (!tree) return null;
  const profile = buildProfile(project);
  const subStages = [];
  for (const step of tree.subStages) {
    const items = step.items
      .filter((entry) => applies(entry.when, profile))
      .map((entry) => ({ ...entry, numbers: resolveNumbers(itemNumbers[entry.slug], profile) }));
    if (items.length === 0) continue;
    let shaped = { ...step, items };
    if (step.titles && profile?.foundation && step.titles[profile.foundation]) {
      shaped.title = step.titles[profile.foundation];
    }
    for (const override of step.overrides ?? []) {
      if (profile && applies(override.when, profile)) shaped = { ...shaped, ...override.set };
    }
    subStages.push(shaped);
  }
  return { ...tree, subStages, profile, keyNumbers: resolveNumbers(stageNumbers[slug], profile) };
}

export function getSubStage(stageSlug, subSlug) {
  const stage = getStageContent(stageSlug);
  if (!stage) return null;
  const subStage = stage.subStages.find((entry) => entry.slug === subSlug) ?? null;
  if (!subStage) return null;
  return { stage, subStage };
}

export function getItem(stageSlug, subSlug, itemSlug) {
  const found = getSubStage(stageSlug, subSlug);
  if (!found) return null;
  const entry = found.subStage.items.find((item) => item.slug === itemSlug) ?? null;
  if (!entry) return null;
  const index = found.subStage.items.findIndex((item) => item.slug === itemSlug);
  return {
    ...found,
    item: entry,
    previous: found.subStage.items[index - 1] ?? null,
    next: found.subStage.items[index + 1] ?? null,
  };
}

export function countStage(stageSlug, project = null) {
  const stage = stageFor(stageSlug, project);
  if (!stage) return { subStages: 0, items: 0 };
  return {
    subStages: stage.subStages.length,
    items: stage.subStages.reduce((sum, subStage) => sum + subStage.items.length, 0),
  };
}

export function contentCounts() {
  return publicStages.map((stage) => ({
    slug: stage.slug,
    title: stage.title,
    ...countStage(stage.slug),
  }));
}

export { checkKey };
