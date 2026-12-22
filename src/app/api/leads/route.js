import { NextResponse } from "next/server";
import { LEADS_PER_DAY, tooManyLeads, visitorAllowed } from "@/lib/lead-limits";
import { createAdminClient } from "@/lib/supabase/admin";
import { recordEvent, visitorContext } from "@/lib/track";

const SOURCES = new Set(["before-you-sign-pdf"]);
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;

/** Stores an email from a lead form. Download is never blocked by a storage failure. */
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (body.website) return NextResponse.json({ ok: true }); // honeypot field filled by bots
  const email = String(body.email || "").trim().toLowerCase();
  const source = String(body.source || "");
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!SOURCES.has(source)) {
    return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!visitorAllowed(ip)) {
    return NextResponse.json({ error: "That is a lot of requests. Please wait a few minutes and try again." }, { status: 429 });
  }
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ ok: true, stored: false });
  const { ref } = await visitorContext();
  // In a flood, keep the address but schedule no follow-up emails: nurture_next_at stays empty.
  const { data: lastDay, error: countError } = await admin
    .from("leads")
    .select("created_at")
    .gte("created_at", new Date(Date.now() - 24 * 3600 * 1000).toISOString())
    .order("created_at", { ascending: false })
    .limit(LEADS_PER_DAY);
  const hold = Boolean(countError) || tooManyLeads((lastDay ?? []).map((row) => row.created_at));
  if (hold) console.warn("lead follow-up emails held", countError?.message || "too many sign-ups");
  const { error } = await admin
    .from("leads")
    .upsert({ email, source, ref, nurture_step: 0, nurture_next_at: hold ? null : new Date(Date.now() + 24 * 3600 * 1000).toISOString() }, { onConflict: "email,source", ignoreDuplicates: true });
  await recordEvent("lead", { path: "/before-you-sign" });
  if (error) console.error("lead insert failed", error.message);
  return NextResponse.json({ ok: true, stored: !error });
}
