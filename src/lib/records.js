import "server-only";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const PHOTO_BUCKET = "site-photos";
const SIGNED_URL_SECONDS = 60 * 60;

/**
 * Photos for a user, newest first, with short-lived signed URLs.
 * Pass stageSlug to limit to one stage.
 */
export async function getPhotos(userId, { stageSlug } = {}) {
  if (!userId || !isSupabaseConfigured()) return [];
  const supabase = await createClient();
  let query = supabase
    .from("photos")
    .select("id, stage_slug, sub_stage_slug, item_slug, storage_path, caption, room, wall, ai_status, ai_comment, ai_second_opinion, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(500);
  if (stageSlug) query = query.eq("stage_slug", stageSlug);
  const { data, error } = await query;
  if (error || !data?.length) return [];
  const { data: signed } = await supabase.storage
    .from(PHOTO_BUCKET)
    .createSignedUrls(data.map((row) => row.storage_path), SIGNED_URL_SECONDS);
  const urls = new Map((signed ?? []).map((entry) => [entry.path, entry.signedUrl]));
  return data.map((row) => ({ ...row, url: urls.get(row.storage_path) ?? null }));
}

export async function getDraws(userId) {
  if (!userId || !isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("draws")
    .select("id, label, stage_slug, amount_usd, status, paid_on, due_on, note, waiver_status, waiver_note, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  return data ?? [];
}

export async function getInspections(userId) {
  if (!userId || !isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("inspections")
    .select("id, stage_slug, name, scheduled_on, result, note, updated_at")
    .eq("user_id", userId);
  return data ?? [];
}

export function photosByKey(photos) {
  const map = new Map();
  for (const photo of photos) {
    const key = photo.item_slug ? `${photo.sub_stage_slug}/${photo.item_slug}` : "__stage__";
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(photo);
  }
  return map;
}

export async function getChangeOrders(userId) {
  if (!userId || !isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("change_orders")
    .select("id, title, stage_slug, amount_usd, status, requested_on, note, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  return data ?? [];
}

export function changeOrderTotals(rows) {
  return rows.reduce(
    (sum, row) => {
      const amount = Number(row.amount_usd || 0);
      if (row.status === "approved") sum.approved += amount;
      else if (row.status === "proposed") sum.proposed += amount;
      return sum;
    },
    { approved: 0, proposed: 0 },
  );
}

export async function getSelections(userId) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("selections")
    .select("id, category, item, stage_slug, allowance_usd, actual_usd, due_on, status, note, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  return data ?? [];
}

/** Allowance vs actual: overage counts only rows with both numbers. */
export function selectionTotals(rows) {
  return rows.reduce(
    (sum, row) => {
      const allowance = Number(row.allowance_usd || 0);
      const actual = row.actual_usd === null || row.actual_usd === undefined ? null : Number(row.actual_usd);
      sum.allowance += allowance;
      if (actual !== null) {
        sum.actual += actual;
        sum.over += actual - allowance;
      }
      if (row.status === "to_choose") sum.open += 1;
      return sum;
    },
    { allowance: 0, actual: 0, over: 0, open: 0 },
  );
}

export async function getSchedule(userId) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("stage_schedule")
    .select("stage_slug, planned_start, planned_end, actual_start, actual_end")
    .eq("user_id", userId);
  return Object.fromEntries((data ?? []).map((row) => [row.stage_slug, row]));
}
