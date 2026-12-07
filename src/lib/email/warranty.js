import "server-only";
import { escapeHtml, SITE_URL, sendEmail } from "@/lib/email/send";

const DAY = 86_400_000;
/** Send at about 10.5 months, so there are a few weeks to book the walkthrough before month 12. */
export const REMIND_AFTER_DAYS = 320;
export const STOP_AFTER_DAYS = 365;

export function warrantyDates(moveIn) {
  if (!moveIn) return null;
  const base = Date.parse(`${moveIn}T12:00:00Z`);
  const at = (months) => {
    const d = new Date(base);
    d.setUTCMonth(d.getUTCMonth() + months);
    return d.toISOString().slice(0, 10);
  };
  return { walkthrough: at(11), oneYear: at(12), twoYear: at(24), tenYear: at(120), remindOn: new Date(base + REMIND_AFTER_DAYS * DAY).toISOString().slice(0, 10) };
}

/** Sends the 11-month walkthrough reminder for one project. */
export async function sendWarrantyReminder(admin, project) {
  const { data: userData } = await admin.auth.admin.getUserById(project.user_id);
  const email = userData?.user?.email;
  if (!email) return { skipped: "no email" };
  const dates = warrantyDates(project.move_in_date);
  const nice = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const link = `${SITE_URL}/warranty`;
  const subject = `Your one-year warranty likely ends ${nice(dates.oneYear)}: time for the 11-month walkthrough`;
  const html = `<!doctype html><html><body style="margin:0;background:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#0f2233">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#c2410c;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;margin:0">Constructions.homes</p>
<h1 style="font-size:22px;margin:10px 0 6px">Book your 11-month walkthrough</h1>
<p style="color:#4b5b6b;margin:0 0 14px">${project.name ? `${escapeHtml(project.name)} · ` : ""}moved in ${nice(project.move_in_date)}</p>
<p style="margin:0 0 14px">Most builder warranties cover workmanship for one year. Yours likely ends around <b>${nice(dates.oneYear)}</b>. Walk the house with the checklist, write down everything, and send the list to your builder in writing before that date.</p>
<a href="${link}" style="display:inline-block;background:#c2410c;color:#fff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:8px">Open the walkthrough checklist</a>
<p style="color:#4b5b6b;font-size:13px;margin:22px 0 0">Check your own warranty document for the exact dates and how claims must be sent.</p>
<p style="color:#8a96a3;font-size:12px;margin:22px 0 0">You get this once because you entered a move-in date on Constructions.homes.</p>
</div></body></html>`;
  const text = `Book your 11-month walkthrough.\n\nYour one-year workmanship warranty likely ends around ${nice(dates.oneYear)}. Walk the house with the checklist and send the list to your builder in writing before then.\n\n${link}`;
  await sendEmail({ to: email, subject, html, text });
  return { sent: true };
}
