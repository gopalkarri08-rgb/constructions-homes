import { NextResponse } from "next/server";
import { emailConfigured } from "@/lib/email/send";
import { NURTURE_DAYS, sendNurtureEmail } from "@/lib/email/nurture";
import { sendStageStartReminder, sendWaiverReminder } from "@/lib/email/reminders";
import { createAdminClient } from "@/lib/supabase/admin";
import { guides } from "@/content/guides";
import { posts } from "@/content/blog";
import { submitIndexNow } from "@/lib/seo/indexnow";

export const maxDuration = 300;
const DAY = 24 * 60 * 60 * 1000;

function isoDate(offsetDays) {
  return new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);
}

/**
 * Daily jobs: follow-up emails to checklist leads, "stage starts soon" reminders,
 * and lien waiver reminders before a payment is due. Vercel Cron calls this with
 * Authorization: Bearer $CRON_SECRET.
 */
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // 0. Tell Bing about guides and blog posts changed in the last 3 days (IndexNow).
  const since = Date.now() - 3 * DAY;
  const changed = [
    ...guides.filter((g) => new Date(g.updated).getTime() >= since).map((g) => `https://constructions.homes/guides/${g.slug}`),
    ...posts.filter((p) => new Date(p.updated || p.date).getTime() >= since).map((p) => `https://constructions.homes/blog/${p.slug}`),
  ];
  const indexnow = changed.length ? await submitIndexNow(changed) : { submitted: 0 };

  if (!emailConfigured()) return NextResponse.json({ skipped: "email not configured", indexnow });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ skipped: "service role not configured" });
  const report = { indexnow, nurture: 0, nurtureSkipped: null, stageStart: 0, waiver: 0, errors: [] };

  // 1. Follow-up emails to people who downloaded the PDF.
  const { data: leads } = await admin
    .from("leads")
    .select("id, email, created_at, nurture_step")
    .is("unsubscribed_at", null)
    .lt("nurture_step", NURTURE_DAYS.length)
    .lte("nurture_next_at", new Date().toISOString())
    .limit(300);
  for (const lead of leads ?? []) {
    try {
      // Stop once they have paid: they no longer need to be sold to.
      const { data: paid } = await admin.rpc("email_has_paid", { p_email: lead.email });
      if (paid === true) {
        await admin.from("leads").update({ nurture_step: NURTURE_DAYS.length }).eq("id", lead.id);
        continue;
      }
      const step = lead.nurture_step + 1;
      const result = await sendNurtureEmail(lead, step);
      if (result.skipped) {
        report.nurtureSkipped = result.skipped;
        break;
      }
      const nextDay = NURTURE_DAYS[step];
      await admin
        .from("leads")
        .update({
          nurture_step: step,
          nurture_next_at: nextDay ? new Date(new Date(lead.created_at).getTime() + nextDay * DAY).toISOString() : null,
        })
        .eq("id", lead.id);
      report.nurture += 1;
    } catch (error) {
      report.errors.push(`lead: ${String(error?.message || error).slice(0, 100)}`);
    }
  }

  // 2. A stage planned to start in the next 1-3 days.
  const { data: starting } = await admin
    .from("stage_schedule")
    .select("user_id, stage_slug, planned_start, actual_start")
    .gte("planned_start", isoDate(1))
    .lte("planned_start", isoDate(3))
    .is("actual_start", null)
    .limit(500);
  for (const row of starting ?? []) {
    try {
      const result = await sendStageStartReminder(admin, row);
      if (result.sent) report.stageStart += 1;
    } catch (error) {
      report.errors.push(`stage: ${String(error?.message || error).slice(0, 100)}`);
    }
  }

  // 3. A payment due in the next 0-3 days with no waiver yet.
  const { data: due } = await admin
    .from("draws")
    .select("id, user_id, label, amount_usd, due_on, status, waiver_status")
    .gte("due_on", isoDate(0))
    .lte("due_on", isoDate(3))
    .neq("status", "paid")
    .limit(500);
  for (const draw of due ?? []) {
    if (["conditional", "unconditional", "not_needed"].includes(draw.waiver_status)) continue;
    try {
      const result = await sendWaiverReminder(admin, draw);
      if (result.sent) report.waiver += 1;
    } catch (error) {
      report.errors.push(`waiver: ${String(error?.message || error).slice(0, 100)}`);
    }
  }

  return NextResponse.json(report);
}
