import "server-only";
import { publicStages } from "@/data/stages-public";
import { checkKey } from "@/lib/check-key";
import { applies, buildProfile, firstStage } from "@/lib/build-profile";
import { BEFORE_WORK, BEFORE_WORK_SLUG, BUYER_STEPS, BUYER_STEPS_SLUG, existingItems, newWorkConditions } from "./existing-house";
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
/** Combine two conditions: both must hold. */
function both(a, b) {
  if (!a) return b;
  if (!b) return a;
  return [...(Array.isArray(a) ? a : [a]), ...(Array.isArray(b) ? b : [b])];
}

// New-foundation checks that already have a house condition also need new ground to be dug.
const NEW_GROUND_ONLY = [
  "read-soils-report",
  "footings-below-frost",
  "slab-vapor-barrier",
  "under-slab-plumbing-test",
  "slab-steel-or-cables",
  "slab-edge-insulation",
  "termite-pretreat",
  "radon-rough-in",
  "storm-safe-room",
];

for (const entry of [...localItems, ...existingItems]) {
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
      if (itemConditions[entry.slug]) entry.when = both(entry.when, itemConditions[entry.slug]);
      if (newWorkConditions[entry.slug]) entry.when = both(entry.when, newWorkConditions[entry.slug]);
      if (NEW_GROUND_ONLY.includes(entry.slug)) entry.when = both(entry.when, { newFoundation: true, build: ["new", "addition"] });
    }
  }
}
// Checks that do not fit some owners: buyers from a production builder do not run the lot or
// hire an owner's rep for the footings; a garage conversion keeps the garage's roof.
const situational = {
  "protect-trees": { notProduction: true },
  "control-erosion": { notProduction: true },
  "book-the-walk": { notProduction: true },
  "check-trusses": { notAdditionType: ["garage"] },
  "check-bracing": { notAdditionType: ["garage"] },
  "install-underlayment": { notAdditionType: ["garage"] },
  "install-shingles": { notAdditionType: ["garage"] },
};
// Buyers pay at closing, not in draws, so the rough-in check is about seeing the inspection results.
const buyerVariants = {
  "hold-the-draw": {
    title: "See the rough-in inspection results before drywall",
    what: "You do not pay draws to a production builder, so your leverage is the pre-drywall walkthrough and the inspection record. Rough-ins that failed and were patched are worth knowing about now.",
    best: "Before your pre-drywall walkthrough, the builder shows you the passed plumbing, electrical and mechanical rough-in inspections, and your own inspector walks the open walls.",
    minimum: "You see that each required rough inspection passed before insulation goes in.",
    howToCheck: ["Ask the site manager for the inspection cards or the city's online permit record.", "Bring your inspector to the pre-drywall walkthrough."],
    redFlags: ["Insulation or drywall is going in before you were offered the pre-drywall walkthrough.", "Nobody can show you whether the rough inspections passed."],
    questions: ["Can I see the passed rough-in inspections before my pre-drywall walkthrough?"],
  },
};
for (const tree of trees) {
  for (const step of tree.subStages) {
    for (const entry of step.items) {
      if (situational[entry.slug]) entry.when = both(entry.when, situational[entry.slug]);
      if (buyerVariants[entry.slug]) entry.variants = [...(entry.variants ?? []), { when: { production: true }, set: buyerVariants[entry.slug] }];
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

for (const entry of [...BEFORE_WORK.items, ...BUYER_STEPS.items]) {
  if (allItemSlugs.has(entry.slug)) throw new Error(`Duplicate item slug ${entry.slug}`);
  allItemSlugs.add(entry.slug);
}
for (const slug of [...NEW_GROUND_ONLY, ...Object.keys(newWorkConditions)]) {
  if (!allItemSlugs.has(slug)) throw new Error(`Condition points at unknown item ${slug}`);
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
  // Renovations and attached additions start with "Before work starts" in their first stage.
  const lead = profile?.existing ? BEFORE_WORK : profile?.production ? BUYER_STEPS : null;
  const steps = lead && firstStage(project) === slug ? [lead, ...tree.subStages] : tree.subStages;
  for (const step of steps) {
    const items = step.items
      .filter((entry) => applies(entry.when, profile))
      .map((entry) => {
        const shaped = (entry.variants ?? []).reduce((acc, variant) => (profile && applies(variant.when, profile) ? { ...acc, ...variant.set } : acc), entry);
        return { ...shaped, numbers: resolveNumbers(itemNumbers[entry.slug], profile) };
      });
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
  const subStage = subSlug === BEFORE_WORK_SLUG ? BEFORE_WORK : subSlug === BUYER_STEPS_SLUG ? BUYER_STEPS : stage.subStages.find((entry) => entry.slug === subSlug) ?? null;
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
