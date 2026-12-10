import "server-only";
import { stageFor } from "@/content";
import { getPublicStage } from "@/data/stages-public";
import { hasPaidAccess, membershipCoversStage } from "@/lib/access";
import { checkKey } from "@/lib/check-key";
import { emailShell, escapeHtml, sendEmail, SITE_URL, unsubscribeToken } from "@/lib/email/send";

const PROJECT_FIELDS =
  "name, construction_type, scope, addition_type, year_built, occupied, stage_overrides, state, foundation_type, climate_zone, coastal, radon_zone, seismic_sdc, wildfire_risk, budget_preference";

function nice(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
}

function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(n) || 0);
}

async function recipient(admin, userId) {
  const [{ data: profile }, { data: userData }, { data: memberships }] = await Promise.all([
    admin.from("profiles").select("id, name, weekly_email").eq("id", userId).maybeSingle(),
    admin.auth.admin.getUserById(userId),
    admin.from("memberships").select("plan, stage_slug, status, expires_at").eq("user_id", userId),
  ]);
  if (!profile?.weekly_email) return null;
  const email = userData?.user?.email;
  if (!email || !hasPaidAccess(memberships ?? [])) return null;
  return { profile, email, memberships: memberships ?? [] };
}

/** Claim a reminder slot; false if it was already sent. */
async function claim(admin, userId, kind, key) {
  const { error } = await admin.from("reminders_sent").insert({ user_id: userId, kind, key });
  return !error;
}

function footer(userId) {
  const unsub = `${SITE_URL}/api/email/unsubscribe?u=${userId}&t=${unsubscribeToken(userId)}`;
  return {
    unsub,
    html: `You get this because you put dates on your Constructions.homes schedule or payments. <a href="${unsub}" style="color:#8a96a3">Turn off reminders</a>.`,
  };
}

/** "Drywall starts Monday: 3 things to check before it goes up." */
export async function sendStageStartReminder(admin, row) {
  const stage = getPublicStage(row.stage_slug);
  if (!stage) return { skipped: "unknown stage" };
  const who = await recipient(admin, row.user_id);
  if (!who || !membershipCoversStage(who.memberships, stage.slug)) return { skipped: "not eligible" };
  const [{ data: project }, { data: checks }] = await Promise.all([
    admin.from("projects").select(PROJECT_FIELDS).eq("user_id", row.user_id).maybeSingle(),
    admin.from("user_item_checks").select("sub_stage_slug, item_slug, checked").eq("user_id", row.user_id).eq("stage_slug", stage.slug),
  ]);
  const done = new Set((checks ?? []).filter((c) => c.checked).map((c) => checkKey(c.sub_stage_slug, c.item_slug)));
  const items = [];
  for (const step of stageFor(stage.slug, project ?? null).subStages) {
    for (const item of step.items) if (!done.has(checkKey(step.slug, item.slug))) items.push(item.title);
  }
  const next = items.slice(0, 3);
  if (!next.length) return { skipped: "all checked" };
  if (!(await claim(admin, row.user_id, "stage_start", `${stage.slug}:${row.planned_start}`))) return { skipped: "already sent" };

  const first = (who.profile.name || "").split(" ")[0];
  const { unsub, html: foot } = footer(row.user_id);
  const subject = `${stage.title} starts ${nice(row.planned_start)}: ${next.length} things to check`;
  const html = emailShell({
    heading: `${first ? `${escapeHtml(first)}, ` : ""}${escapeHtml(stage.title)} is planned to start ${nice(row.planned_start)}`,
    subheading: project?.name ? escapeHtml(project.name) : "",
    bodyHtml: `<p style="margin:0 0 10px">Check these while the work is still open:</p><ol style="background:#fff;border:1px solid #e3e0d8;border-radius:10px;padding:14px 14px 14px 34px;margin:0">${next
      .map((t) => `<li style="margin:6px 0">${escapeHtml(t)}</li>`)
      .join("")}</ol>`,
    cta: { href: `${SITE_URL}/stage/${stage.slug}`, label: "Open the checklist" },
    footerHtml: foot,
  });
  const text = `${stage.title} starts ${nice(row.planned_start)}.\n\n${next.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\n${SITE_URL}/stage/${stage.slug}\n\nTurn off reminders: ${unsub}`;
  await sendEmail({ to: who.email, subject, html, text, headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } });
  return { sent: true };
}

/** "Payment due Friday: get the conditional lien waiver first." */
export async function sendWaiverReminder(admin, draw) {
  const who = await recipient(admin, draw.user_id);
  if (!who) return { skipped: "not eligible" };
  if (!(await claim(admin, draw.user_id, "waiver", `${draw.id}:${draw.due_on}`))) return { skipped: "already sent" };
  const { unsub, html: foot } = footer(draw.user_id);
  const subject = `Payment due ${nice(draw.due_on)}: get the lien waiver first`;
  const html = emailShell({
    heading: `${escapeHtml(draw.label)}${draw.amount_usd ? ` (${money(draw.amount_usd)})` : ""} is due ${nice(draw.due_on)}`,
    bodyHtml:
      `<p style="margin:0 0 12px">Before you pay, ask the builder for a <b>conditional lien waiver</b> for this amount. After the payment clears, get the <b>unconditional</b> one. Ask for waivers from the major subs and suppliers too.</p>` +
      `<p style="margin:0">Also check the work this payment is for is done and, where needed, inspected.</p>`,
    cta: { href: `${SITE_URL}/payments`, label: "Open Payments" },
    footerHtml: foot,
  });
  const text = `${draw.label} is due ${nice(draw.due_on)}.\n\nBefore you pay, get a conditional lien waiver for this amount; after it clears, get the unconditional one.\n\n${SITE_URL}/payments\n\nTurn off reminders: ${unsub}`;
  await sendEmail({ to: who.email, subject, html, text, headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } });
  return { sent: true };
}
