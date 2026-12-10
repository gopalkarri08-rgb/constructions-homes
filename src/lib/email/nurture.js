import "server-only";
import { emailShell, escapeHtml, postalAddress, sendEmail, signedToken, SITE_URL } from "@/lib/email/send";

/** Days after the download that each email goes out. */
export const NURTURE_DAYS = [1, 3, 6, 10, 15];

function link(path, step) {
  const sep = path.includes("?") ? "&" : "?";
  return `${SITE_URL}${path}${sep}utm_source=email&utm_medium=nurture&utm_campaign=pdf-${step}`;
}

const p = (text) => `<p style="margin:0 0 14px">${text}</p>`;
const list = (items) =>
  `<ul style="margin:0 0 14px;padding-left:20px">${items.map((i) => `<li style="margin:6px 0">${i}</li>`).join("")}</ul>`;

/** The five follow-up emails. Plain, useful, one link each. */
function content(step, code) {
  switch (step) {
    case 1:
      return {
        subject: "The 3 contract terms that cost homeowners the most",
        heading: "Three things to check before you sign",
        body:
          p("Thanks for downloading the checklist. Most money on a custom home is lost on paper, before the first shovel goes in. These three terms do the most damage:") +
          list([
            "<b>A payment schedule that runs ahead of the work.</b> If 40% is due by framing, and the builder stops, that money is hard to get back.",
            "<b>Low allowances.</b> They make a bid look cheaper, then come back as overages.",
            "<b>A vague change-order clause.</b> Every change should be priced and signed before the work, at a markup the contract states.",
          ]) +
          p("You can check the first one in two minutes: copy your payment schedule into our free checker."),
        cta: { href: link("/tools/payment-schedule", 1), label: "Check my payment schedule" },
      };
    case 2:
      return {
        subject: "What the city inspector does not check",
        heading: "The inspector checks the code. Nobody checks the rest.",
        body:
          p("A city inspection is a short visit at a few fixed points, checking the minimum for life safety. It does not check that the work matches your plans and contract, the finish quality, or whether a payment has been earned.") +
          p("Framing is where this matters most: stud spacing, headers over openings, shear walls and hold-downs all disappear behind drywall. Our Framing checklist is free with an account."),
        cta: { href: link("/stage/framing", 2), label: "Open the free Framing checklist" },
      };
    case 3:
      return {
        subject: "5 things to photograph before the walls close",
        heading: "Photograph these before drywall",
        body:
          p("Once insulation and drywall go up, these are gone. Dated photos settle arguments later and help every future repair:") +
          list([
            "Every wall with the plumbing and wiring in it, with a tape measure in the shot",
            "Shear walls, hold-downs and the straps that tie the roof down",
            "Window and door flashing from the outside",
            "Any beam or header the plans call out",
            "The duct runs and where they pass through framing",
          ]) +
          p("With a plan, you can add a photo to any check and get an AI second look at what it shows."),
        cta: { href: link("/signup", 3), label: "Start free" },
      };
    case 4:
      return {
        subject: "Lien waivers, in plain English",
        heading: "Don't pay twice for the same work",
        body:
          p("If your builder doesn't pay a sub or supplier, they can put a lien on your house, even though you paid the builder. A lien waiver is their signed note saying they have been paid.") +
          list([
            "Before each payment: get a <b>conditional</b> waiver for that amount.",
            "After it clears: get the <b>unconditional</b> one.",
            "Ask for waivers from the major subs and suppliers too, not just the builder.",
          ]) +
          p("Our Payments tracker ties each payment to its stage and flags any paid without a waiver."),
        cta: { href: link("/pricing", 4), label: "See what's included" },
      };
    default:
      return {
        subject: code ? `Your build, stage by stage (${code} inside)` : "Your build, stage by stage",
        heading: "A checklist for every stage of your build",
        body:
          p("Over the past two weeks you've seen what goes wrong most: the contract, the inspection gaps, what gets covered up, and lien waivers. Constructions.homes puts all of it in one place for your house: a checklist for each stage, what to ask your builder, when to hold a payment, and AI review of your contract, bids and site photos.") +
          p(`One stage is $39. All stages are $199, one time, with a 7-day money-back guarantee.${code ? ` Use code <b>${escapeHtml(code)}</b> at checkout for a discount.` : ""}`),
        cta: { href: link(code ? `/pricing?code=${encodeURIComponent(code)}` : "/pricing", 5), label: "See the plans" },
      };
  }
}

/** Send follow-up email `step` (1-5) to a lead. Returns { sent } or { skipped }. */
export async function sendNurtureEmail(lead, step) {
  const address = postalAddress();
  if (!address) return { skipped: "MAIL_POSTAL_ADDRESS not set" };
  const code = (process.env.NURTURE_DISCOUNT_CODE || "").trim().toUpperCase() || null;
  const { subject, heading, body, cta } = content(step, code);
  const unsub = `${SITE_URL}/api/email/unsubscribe?l=${lead.id}&t=${signedToken(`lead:${lead.id}`)}`;
  const footer = `You get these because you downloaded the Before-you-sign checklist on Constructions.homes. ${step < 5 ? `${5 - step} more to come. ` : "This is the last one. "}<a href="${unsub}" style="color:#8a96a3">Unsubscribe</a>.<br>Constructions.homes · ${escapeHtml(address)}`;
  const html = emailShell({ heading, bodyHtml: body, cta, footerHtml: footer });
  const text = `${heading}\n\n${body.replace(/<li[^>]*>/g, "- ").replace(/<[^>]+>/g, "").replace(/\n{3,}/g, "\n\n")}\n\n${cta.label}: ${cta.href}\n\nUnsubscribe: ${unsub}\nConstructions.homes · ${address}`;
  await sendEmail({
    to: lead.email,
    subject,
    html,
    text,
    headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  });
  return { sent: true };
}
