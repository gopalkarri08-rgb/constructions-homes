import "server-only";
import { projectStages } from "@/lib/build-profile";
import { getStageContent, stageFor } from "@/content";
import { publicStages } from "@/data/stages-public";
import { membershipCoversStage } from "@/lib/access";
import { checkKey } from "@/lib/check-key";
import { escapeHtml, sendEmail, SITE_URL, unsubscribeToken } from "@/lib/email/send";

/**
 * Builds and sends the weekly "what to check" email for one profile.
 * Returns { sent: true } or { skipped: reason }. force: send even when no stage
 * has open checks (used for the admin test email).
 */
export async function sendWeeklyEmail(admin, profile, { force = false, to = null } = {}) {
  const [{ data: userData }, { data: memberships }, { data: project }, { data: checks }] = await Promise.all([
    admin.auth.admin.getUserById(profile.id),
    admin.from("memberships").select("plan, stage_slug, status, expires_at").eq("user_id", profile.id),
    admin.from("projects").select("name, current_stage_slug, construction_type, scope, addition_type, year_built, occupied, stage_overrides, state, foundation_type, climate_zone, coastal, radon_zone, seismic_sdc, wildfire_risk, construction_type, budget_preference").eq("user_id", profile.id).maybeSingle(),
    admin.from("user_item_checks").select("stage_slug, sub_stage_slug, item_slug, checked").eq("user_id", profile.id),
  ]);
  const email = to || userData?.user?.email;
  if (!email) return { skipped: "no email" };

  const done = new Set((checks ?? []).filter((c) => c.checked).map((c) => `${c.stage_slug}:${checkKey(c.sub_stage_slug, c.item_slug)}`));
  const open = (slug) => {
    const items = [];
    for (const step of stageFor(slug, project ?? null).subStages) {
      for (const item of step.items) if (!done.has(`${slug}:${checkKey(step.slug, item.slug)}`)) items.push(item.title);
    }
    return items;
  };
  const inProject = new Set(projectStages(project ?? null).filter((entry) => entry.included).map((entry) => entry.slug));
  const covered = publicStages.filter((stage) => membershipCoversStage(memberships ?? [], stage.slug) && inProject.has(stage.slug));
  let stage = covered.find((s) => s.slug === project?.current_stage_slug) ?? covered.find((s) => open(s.slug).length) ?? null;
  if (!stage) {
    if (!force) return { skipped: "no open stage" };
    stage = covered[0] ?? publicStages[0];
  }
  let next = open(stage.slug).slice(0, 3);
  if (!next.length) {
    if (!force) return { skipped: "nothing to check" };
    next = getStageContent(stage.slug).brief.checklist.slice(0, 3);
  }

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
  const text = `What to check this week - Stage ${stage.id}: ${stage.title}\n\n${next.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nOpen the checklist: ${link}\n\nUnsubscribe: ${unsub}`;
  await sendEmail({
    to: email,
    subject,
    html,
    text,
    headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  });
  return { sent: true };
}
