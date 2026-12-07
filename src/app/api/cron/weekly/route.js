import { NextResponse } from "next/server";
import { emailConfigured } from "@/lib/email/send";
import { sendWeeklyEmail } from "@/lib/email/weekly";
import { REMIND_AFTER_DAYS, sendWarrantyReminder, STOP_AFTER_DAYS } from "@/lib/email/warranty";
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
  // 11-month warranty walkthrough reminders, sent once per move-in date.
  const day = (n) => new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);
  const { data: due } = await admin
    .from("projects")
    .select("user_id, name, move_in_date")
    .is("warranty_reminder_sent_at", null)
    .lte("move_in_date", day(REMIND_AFTER_DAYS))
    .gte("move_in_date", day(STOP_AFTER_DAYS))
    .limit(BATCH);
  let warranty = 0;
  for (const project of due ?? []) {
    try {
      const result = await sendWarrantyReminder(admin, project);
      if (result.sent) {
        await admin.from("projects").update({ warranty_reminder_sent_at: new Date().toISOString() }).eq("user_id", project.user_id);
        warranty += 1;
      }
    } catch (error) {
      failures.push(String(error?.message || error).slice(0, 120));
    }
  }

  return NextResponse.json({ sent, warranty, failed: failures.length, failures: failures.slice(0, 5) });
}
