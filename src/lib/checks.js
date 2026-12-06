import "server-only";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkKey } from "@/lib/check-key";

export async function getStageChecks(userId, stageSlug) {
  if (!userId || !isSupabaseConfigured()) {
    return { ready: false, keys: new Set() };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("user_item_checks")
    .select("sub_stage_slug, item_slug, checked")
    .eq("user_id", userId)
    .eq("stage_slug", stageSlug);

  if (error) return { ready: false, keys: new Set() };

  const keys = new Set(
    (data ?? [])
      .filter((row) => row.checked)
      .map((row) => checkKey(row.sub_stage_slug, row.item_slug)),
  );
  return { ready: true, keys };
}

export function progressFor(subStages, keys, skippedSlugs = new Set()) {
  let total = 0;
  let done = 0;
  const bySub = {};
  for (const subStage of subStages) {
    const skipped = Boolean(subStage.optional) && skippedSlugs.has(subStage.slug);
    let subDone = 0;
    if (!skipped) {
      for (const entry of subStage.items) {
        total += 1;
        if (keys.has(checkKey(subStage.slug, entry.slug))) {
          done += 1;
          subDone += 1;
        }
      }
    }
    bySub[subStage.slug] = {
      done: subDone,
      total: subStage.items.length,
      skipped,
    };
  }
  return { done, total, bySub };
}

/** All ticks and skips for a user, grouped by stage. One query each. */
export async function getAllProgressData(userId) {
  const empty = { ready: false, checks: new Map(), skips: new Map() };
  if (!userId || !isSupabaseConfigured()) return empty;
  const supabase = await createClient();
  const [checkResult, skipResult] = await Promise.all([
    supabase.from("user_item_checks").select("stage_slug, sub_stage_slug, item_slug, checked").eq("user_id", userId),
    supabase.from("user_step_skips").select("stage_slug, sub_stage_slug, skipped").eq("user_id", userId),
  ]);
  if (checkResult.error) return empty;
  const checks = new Map();
  for (const row of checkResult.data ?? []) {
    if (!row.checked) continue;
    if (!checks.has(row.stage_slug)) checks.set(row.stage_slug, new Set());
    checks.get(row.stage_slug).add(checkKey(row.sub_stage_slug, row.item_slug));
  }
  const skips = new Map();
  for (const row of skipResult.data ?? []) {
    if (!row.skipped) continue;
    if (!skips.has(row.stage_slug)) skips.set(row.stage_slug, new Set());
    skips.get(row.stage_slug).add(row.sub_stage_slug);
  }
  return { ready: true, checks, skips };
}
