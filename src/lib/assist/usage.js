import "server-only";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

/** Per-member AI limits. Days and months are rolling windows (24 hours, 30 days). */
export const AI_LIMITS = {
  chat: { day: 60, month: 600, label: "questions" },
  photo: { day: 30, month: 300, label: "photo reviews" },
  second_opinion: { day: 5, month: 10, label: "detailed second opinions" },
  bid_compare: { day: 3, month: 10, label: "bid comparisons" },
  contract_review: { day: 3, month: 10, label: "contract reviews" },
};

const DAY = 24 * 60 * 60 * 1000;

async function countSince(supabase, userId, kind, sinceMs) {
  const { count } = await supabase
    .from("ai_usage")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("kind", kind)
    .gte("created_at", new Date(Date.now() - sinceMs).toISOString());
  return count ?? 0;
}

/** Returns { ok, message } before an AI call. */
export async function checkAiLimit(userId, kind) {
  const limit = AI_LIMITS[kind];
  if (!limit || !isSupabaseConfigured()) return { ok: true };
  const supabase = await createClient();
  const [day, month] = await Promise.all([
    countSince(supabase, userId, kind, DAY),
    countSince(supabase, userId, kind, 30 * DAY),
  ]);
  if (day >= limit.day) {
    return { ok: false, message: `You have used today's ${limit.day} ${limit.label}. More open up over the next 24 hours.` };
  }
  if (month >= limit.month) {
    return { ok: false, message: `You have used this month's ${limit.month} ${limit.label}. More open up as older ones pass 30 days.` };
  }
  return { ok: true };
}

export async function recordAiUsage(userId, kind, model) {
  if (!isSupabaseConfigured()) return;
  const supabase = await createClient();
  await supabase.from("ai_usage").insert({ user_id: userId, kind, model: model || null });
}

/** Usage in the last 30 days for each kind, for the member's own view. */
export async function aiUsageSummary(userId) {
  if (!userId || !isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const kinds = Object.keys(AI_LIMITS);
  const counts = await Promise.all(kinds.map((kind) => countSince(supabase, userId, kind, 30 * DAY)));
  return kinds.map((kind, index) => ({ kind, used: counts[index], ...AI_LIMITS[kind] }));
}
