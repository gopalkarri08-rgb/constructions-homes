import { NextResponse } from "next/server";
import { getStageContent } from "@/content";
import { publicStages } from "@/data/stages-public";
import { membershipCoversStage } from "@/lib/access";
import { checkKey } from "@/lib/check-key";
import { emailConfigured, escapeHtml, sendEmail, SITE_URL, unsubscribeToken } from "@/lib/email/send";
import { createAdminClient } from "@/lib/supabase/admin";

export const maxDuration = 300;
const BATCH = 200;
const SIX_DAYS = 6 * 24 * 60 * 60 * 1000;

/**
 * Weekly "what to check this week" email. Called by Vercel Cron (see vercel.json).
 * Vercel sends Authorization: Bearer $CRON_SECRET.
 */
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
      const [{ data: userData }, { data: memberships }, { data: project }, { data: checks }] = await Promise.all([
        admin.auth.admin.getUserById(profile.id),
        admin.from("memberships").select("plan, stage_slug, status, expires_at").eq("user_id", profile.id),
        admin.from("projects").select("name, current_stage_slug").eq("user_id", profile.id).maybeSingle(),
        admin.from("user_item_checks").select("stage_slug, sub_stage_slug, item_slug, checked").eq("user_id", profile.id),
      ]);
      const email = userData?.user?.email;
      if (!email) continue;

      const done = new Set((checks ?? []).filter((c) => c.checked).map((c) => `${c.stage_slug}:${checkKey(c.sub_stage_slug, c.item_slug)}`));
      const open = (slug) => {
        const items = [];
        for (const step of getStageContent(slug).subStages) {
          for (const item of step.items) if (!done.has(`${slug}:${checkKey(step.slug, item.slug)}`)) items.push(item.title);
        }
        return items;
      };
      const covered = publicStages.filter((stage) => membershipCoversStage(memberships ?? [], stage.slug));
      const stage =
        covered.find((s) => s.slug === project?.current_stage_slug) ?? covered.find((s) => open(s.slug).length) ?? null;
      if (!stage) continue;
      const next = open(stage.slug).slice(0, 3);
      if (!next.length) continue;

      const first = (profile.name || "").split(" ")[0];
      const link = `${SITE_URL}/stage/${stage.slug}`;
      const unsub = `${SITE_URL}/api/email/unsubscribe?u=${profile.id}&t=${unsubscribeToken(profile.id)}`;
      const subject = `This week at ${stage.title.toLowerCase()}: ${next.length} things to check`;
      const html = `<!doctype html><html><body style="margin:0;background:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#0f2233">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#c2410c;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;margin:0">Constructions.homes</p>
<h1 style="font-size:22px;margin:10px 0 6px">${first ? `${escapeHtml(first)}, here` : "Here"} is what to check this week</h1>
<p style="color:#4b5b6b;margin:0 0 18px">Stage ${stage.id}: ${escapeHtml(stage.title)}${project?.name ? ` · ${escapeHtml(project.name)}` : ""}</p>
<ol style="background:#fff;border:1px solid #e3e0d8;border-radius:10px;padding:16px 16px 16px 36px;margin:0 0 18px">
${next.map((title) => `<li style="margin:6px 0">${escapeHtml(title)}</li>`).join("")}
</ol>
<a href="${link}" style="display:inline-block;background:#c2410c;color:#fff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:8px">Open the checklist</a>
<p style="color:#4b5b6b;font-size:13px;margin:22px 0 0">Walk the site while the work is still visible, tick what you see, and add a photo for review if something looks off.</p>
<p style="color:#8a96a3;font-size:12px;margin:22px 0 0">You get this weekly because you have a Constructions.homes account. <a href="${unsub}" style="color:#8a96a3">Unsubscribe</a>.</p>
</div></body></html>`;
      const text = `What to check this week — Stage ${stage.id}: ${stage.title}\n\n${next.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nOpen the checklist: ${link}\n\nUnsubscribe: ${unsub}`;
      await sendEmail({
        to: email,
        subject,
        html,
        text,
        headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      await admin.from("profiles").update({ last_weekly_email_at: new Date().toISOString() }).eq("id", profile.id);
      sent += 1;
    } catch (error) {
      failures.push(String(error?.message || error).slice(0, 120));
    }
  }
  return NextResponse.json({ sent, failed: failures.length, failures: failures.slice(0, 5) });
}
