import "server-only";
import { cookies, headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

/** Events the browser may send. Server-only events (signup, paid…) are recorded with recordEvent directly. */
export const CLIENT_EVENTS = new Set(["pageview", "pdf_download", "pay_click", "tool_used", "share_click", "partner_inquiry"]);

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|monitor|curl|wget|python|axios/i;

function parseSource(raw) {
  try {
    const value = JSON.parse(raw || "{}");
    return {
      source: String(value.s || "").slice(0, 60) || null,
      medium: String(value.m || "").slice(0, 60) || null,
      campaign: String(value.c || "").slice(0, 80) || null,
      referrer_host: String(value.h || "").slice(0, 80) || null,
    };
  } catch {
    return { source: null, medium: null, campaign: null, referrer_host: null };
  }
}

/** Visitor ID and first-touch source from our own cookies, for tying a signup or payment to where it came from. */
export async function visitorContext() {
  const jar = await cookies();
  const head = await headers();
  const ua = head.get("user-agent") || "";
  return {
    bot: BOT.test(ua),
    visitor: (jar.get("ch_vid")?.value || "").replace(/[^a-z0-9]/gi, "").slice(0, 32) || null,
    ref: (jar.get("ch_ref")?.value || "").replace(/[^A-Z0-9-]/g, "").slice(0, 40) || null,
    country: (head.get("x-vercel-ip-country") || "").slice(0, 2) || null,
    device: /mobile|iphone|android/i.test(ua) ? "mobile" : "desktop",
    ...parseSource(decodeURIComponent(jar.get("ch_src")?.value || "")),
  };
}

/** Record one event. Never throws: tracking must not break the page or the payment. */
export async function recordEvent(name, { userId = null, path = null } = {}) {
  try {
    const admin = createAdminClient();
    if (!admin) return;
    const context = await visitorContext();
    if (context.bot) return;
    const { bot, ...fields } = context;
    await admin.from("events").insert({ name, path: path ? String(path).slice(0, 200) : null, user_id: userId, ...fields });
  } catch {}
}

/**
 * A new account: record the signup once and keep the partner code it came with.
 * Safe to call more than once for the same user.
 */
export async function noteSignup(user) {
  try {
    if (!user?.id) return;
    const created = new Date(user.created_at || 0).getTime();
    if (Date.now() - created > 30 * 60 * 1000) return; // Only brand-new accounts.
    const admin = createAdminClient();
    if (!admin) return;
    const { count } = await admin.from("events").select("id", { count: "exact", head: true }).eq("name", "signup").eq("user_id", user.id);
    if (count) return;
    await recordEvent("signup", { userId: user.id, path: "/signup" });
    const { ref } = await visitorContext();
    if (ref) await admin.from("profiles").update({ referred_by: ref }).eq("id", user.id).is("referred_by", null);
  } catch {}
}
