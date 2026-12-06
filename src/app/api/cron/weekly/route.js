import { NextResponse } from "next/server";
import { emailConfigured } from "@/lib/email/send";
import { sendWeeklyEmail } from "@/lib/email/weekly";
import { createAdminClient } from "@/lib/supabase/admin";

export const maxDuration = 300;
const BATCH = 200;
const SIX_DAYS = 6 * 24 * 60 * 60 * 1000;

/** Weekly "what to check" email. Called by Vercel Cron (vercel.json) with Authorization: Bearer $CRON_SECRET. */
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!emailConfigured()) return NextResponse.json({ skipped: "RESEND_API_KEY or EMAIL_FROM not set" });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ skipped: "service role not configured" });

  const cutoff = new Date(Date.now() - SIX_DAYS).toISOString();
  const { data: profiles } = await admin
    .from("profiles")
    .select("id, name, last_weekly_email_at")
    .eq("weekly_email", true)
    .or(`last_weekly_email_at.is.null,last_weekly_email_at.lt.${cutoff}`)
    .limit(BATCH);

  let sent = 0;
  const failures = [];
  for (const profile of profiles ?? []) {
    try {
      const result = await sendWeeklyEmail(admin, profile);
      if (result.sent) {
        await admin.from("profiles").update({ last_weekly_email_at: new Date().toISOString() }).eq("id", profile.id);
        sent += 1;
      }
    } catch (error) {
      failures.push(String(error?.message || error).slice(0, 120));
    }
  }
  return NextResponse.json({ sent, failed: failures.length, failures: failures.slice(0, 5) });
}
