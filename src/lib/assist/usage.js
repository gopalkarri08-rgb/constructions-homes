import "server-only";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

/** Daily caps stop bursts. Labels are used in messages. */
export const AI_LIMITS = {
  chat: { day: 60, label: "questions" },
  photo: { day: 30, label: "photo reviews" },
  second_opinion: { day: 5, label: "detailed second opinions" },
  bid_compare: { day: 3, label: "bid comparisons" },
  contract_review: { day: 3, label: "contract reviews" },
};

/**
 * What each pass includes in total, counted from the day the pass started. Sized so a normal
 * owner never reaches them and the heaviest possible use stays under about 10% of the price.
 */
export const PASS_ALLOWANCE = {
  buyer: { chat: 500, photo: 150, second_opinion: 5, bid_compare: 2, contract_review: 3 },
  renovation: { chat: 500, photo: 200, second_opinion: 10, bid_compare: 3, contract_review: 3 },
  addition: { chat: 800, photo: 300, second_opinion: 15, bid_compare: 5, contract_review: 5 },
  full_pass: { chat: 1500, photo: 500, second_opinion: 25, bid_compare: 5, contract_review: 5 },
  // Per live single stage; several stages add up.
  stage: { chat: 150, photo: 60, second_opinion: 3, bid_compare: 1, contract_review: 1 },
};
const RANK = { buyer: 1, renovation: 2, addition: 3, full_pass: 4, monthly: 4 };

/** The member's best live pass and when it started. Legacy monthly and stage plans use the largest allowance. */
async function currentPass(supabase, userId) {
  const { data } = await supabase.from("memberships").select("plan, status, starts_at, expires_at").eq("user_id", userId);
  const now = Date.now();
  const live = (data ?? []).filter(
    (m) => (m.status === "active" || (m.status === "cancelled" && m.expires_at)) && (!m.expires_at || Date.parse(m.expires_at) > now),
  );
  const pass = live.filter((m) => RANK[m.plan]).sort((a, b) => RANK[b.plan] - RANK[a.plan])[0];
  if (pass) return { plan: pass.plan === "monthly" ? "full_pass" : pass.plan, since: Date.parse(pass.starts_at) || now - 365 * DAY_MS };
  const stages = live.filter((m) => m.plan === "stage");
  if (stages.length) {
    const since = Math.min(...stages.map((m) => Date.parse(m.starts_at) || now - 90 * DAY_MS));
    return { plan: "stage", since, times: stages.length };
  }
  if (live.length) return { plan: "full_pass", since: now - 30 * DAY_MS };
  return null;
}
const DAY_MS = 24 * 60 * 60 * 1000;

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
  const pass = await currentPass(supabase, userId);
  const allowance = pass ? (PASS_ALLOWANCE[pass.plan]?.[kind] ?? 0) * (pass.times || 1) || null : null;
  const [day, total] = await Promise.all([
    countSince(supabase, userId, kind, DAY),
    allowance ? countSince(supabase, userId, kind, Date.now() - pass.since) : Promise.resolve(0),
  ]);
  if (day >= limit.day) {
    return { ok: false, message: `You have used today's ${limit.day} ${limit.label}. More open up over the next 24 hours.` };
  }
  if (allowance && total >= allowance) {
    return {
      ok: false,
      message: `You have used the ${allowance} ${limit.label} included in your plan. Reply to your welcome email or use the contact page if you need more.`,
    };
  }
  return { ok: true };
}

export async function recordAiUsage(userId, kind, model) {
  if (!isSupabaseConfigured()) return;
  const supabase = await createClient();
  await supabase.from("ai_usage").insert({ user_id: userId, kind, model: model || null });
}

/** Usage on the member's current pass for each kind, for the member's own view. */
export async function aiUsageSummary(userId) {
  if (!userId || !isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const pass = await currentPass(supabase, userId);
  const base = PASS_ALLOWANCE[pass?.plan] ?? PASS_ALLOWANCE.full_pass;
  const allowance = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, v * (pass?.times || 1)]));
  const since = pass ? Date.now() - pass.since : 30 * DAY;
  const kinds = Object.keys(AI_LIMITS);
  const counts = await Promise.all(kinds.map((kind) => countSince(supabase, userId, kind, since)));
  return kinds.map((kind, index) => ({ kind, used: counts[index], month: allowance[kind], ...AI_LIMITS[kind] }));
}
