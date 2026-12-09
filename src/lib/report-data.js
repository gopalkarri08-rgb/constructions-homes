import "server-only";
import { projectStages } from "@/lib/build-profile";
import { getItem, stageFor } from "@/content";
import { publicStages } from "@/data/stages-public";
import { checkKey } from "@/lib/check-key";
import { progressFor } from "@/lib/checks";
import { PHOTO_BUCKET } from "@/lib/records";

/**
 * Everything the handover report shows, read with the given Supabase client.
 * The member's own page passes their session client; a shared link passes the
 * service-role client after checking the share token.
 */
export async function loadReport(supabase, userId) {
  const [project, checks, skips, inspections, draws, changes, photos] = await Promise.all([
    supabase
      .from("projects")
      .select("name, city, state, stories, foundation_type, climate_zone, coastal, zip, county_name, radon_zone, seismic_sdc, wildfire_risk, construction_type, budget_preference, budget_usd, home_size_sqft, scope, year_built, occupied, addition_type, stage_overrides, current_stage_slug")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("user_item_checks").select("stage_slug, sub_stage_slug, item_slug, checked").eq("user_id", userId),
    supabase.from("user_step_skips").select("stage_slug, sub_stage_slug, skipped").eq("user_id", userId),
    supabase.from("inspections").select("stage_slug, name, scheduled_on, result, note").eq("user_id", userId),
    supabase.from("draws").select("id, label, stage_slug, amount_usd, status, paid_on").eq("user_id", userId).order("created_at"),
    supabase.from("change_orders").select("id, title, stage_slug, amount_usd, status, requested_on").eq("user_id", userId).order("created_at"),
    supabase
      .from("photos")
      .select("id, stage_slug, sub_stage_slug, item_slug, storage_path, caption, ai_status, ai_comment, ai_second_opinion, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(200),
  ]);

  const checkMap = new Map();
  for (const row of checks.data ?? []) {
    if (!row.checked) continue;
    if (!checkMap.has(row.stage_slug)) checkMap.set(row.stage_slug, new Set());
    checkMap.get(row.stage_slug).add(checkKey(row.sub_stage_slug, row.item_slug));
  }
  const skipMap = new Map();
  for (const row of skips.data ?? []) {
    if (!row.skipped) continue;
    if (!skipMap.has(row.stage_slug)) skipMap.set(row.stage_slug, new Set());
    skipMap.get(row.stage_slug).add(row.sub_stage_slug);
  }

  const included = new Set(projectStages(project.data ?? null).filter((entry) => entry.included).map((entry) => entry.slug));
  const stages = publicStages.filter((stage) => !project.data || included.has(stage.slug)).map((stage) => {
    const tree = stageFor(stage.slug, project.data ?? null);
    const keys = checkMap.get(stage.slug) ?? new Set();
    const skipped = skipMap.get(stage.slug) ?? new Set();
    const progress = progressFor(tree.subStages, keys, skipped);
    const open = [];
    for (const step of tree.subStages) {
      if (step.optional && skipped.has(step.slug)) continue;
      for (const item of step.items) {
        if (!keys.has(checkKey(step.slug, item.slug))) open.push({ step: step.title, title: item.title });
      }
    }
    return { slug: stage.slug, id: stage.id, title: stage.title, done: progress.done, total: progress.total, open };
  });

  let photoRows = photos.data ?? [];
  if (photoRows.length) {
    const { data: signed } = await supabase.storage
      .from(PHOTO_BUCKET)
      .createSignedUrls(photoRows.map((row) => row.storage_path), 60 * 60);
    const urls = new Map((signed ?? []).map((entry) => [entry.path, entry.signedUrl]));
    photoRows = photoRows.map((row) => ({
      ...row,
      url: urls.get(row.storage_path) ?? null,
      label: [
        publicStages.find((s) => s.slug === row.stage_slug)?.title,
        row.item_slug ? getItem(row.stage_slug, row.sub_stage_slug, row.item_slug)?.item.title : null,
      ]
        .filter(Boolean)
        .join(" · "),
    }));
  }

  return {
    project: project.data ?? null,
    stages,
    inspections: inspections.data ?? [],
    draws: draws.data ?? [],
    changes: changes.data ?? [],
    photos: photoRows,
  };
}
