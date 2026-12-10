import { NextResponse } from "next/server";
import { emailConfigured, escapeHtml, sendEmail } from "@/lib/email/send";
import { getViewer } from "@/lib/session";

const TOPICS = new Set(["Question", "Billing or refund", "Account", "Report a problem", "Delete my account", "Privacy request", "Arbitration opt-out", "Partnership", "Other"]);
const recent = new Map();

/** Contact form: emails the site owner, with the sender as reply-to. */
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (body.website) return NextResponse.json({ ok: true }); // honeypot field filled by bots
  const email = String(body.email || "").trim().toLowerCase().slice(0, 200);
  const name = String(body.name || "").trim().slice(0, 100);
  const topic = TOPICS.has(body.topic) ? body.topic : "Other";
  const message = String(body.message || "").trim().slice(0, 5000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Enter an email we can reply to." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Tell us a little more (at least a sentence)." }, { status: 400 });

  // Light per-instance limit: 3 messages per email or address per 10 minutes.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  for (const key of [email, ip]) {
    const hits = (recent.get(key) || []).filter((t) => now - t < 600_000);
    if (hits.length >= 3) return NextResponse.json({ error: "Thanks, we have your messages. Please wait a few minutes before sending more." }, { status: 429 });
    recent.set(key, [...hits, now]);
  }

  const to = (process.env.CONTACT_INBOX || process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!emailConfigured() || !to.length) return NextResponse.json({ error: "The form is not connected yet. Please try again later." }, { status: 503 });

  const viewer = await getViewer().catch(() => ({}));
  const account = viewer?.user ? `${viewer.user.email} (signed in, id ${viewer.user.id})` : "not signed in";
  const html = `<div style="font-family:Arial,sans-serif;color:#0f2233">
<p><strong>${escapeHtml(topic)}</strong> from ${escapeHtml(name || "(no name)")} &lt;${escapeHtml(email)}&gt;</p>
<p style="color:#6b7a89;font-size:13px">Account: ${escapeHtml(account)}</p>
<div style="white-space:pre-wrap;border-left:3px solid #c2410c;padding-left:12px">${escapeHtml(message)}</div>
<p style="color:#6b7a89;font-size:13px">Reply to this email to answer them.</p></div>`;
  try {
    await sendEmail({ to, replyTo: email, subject: `[Contact] ${topic}: ${name || email}`, html, text: `${topic} from ${name} <${email}>\nAccount: ${account}\n\n${message}` });
    return NextResponse.json({ ok: true });
  } catch (cause) {
    console.error("contact send failed", String(cause?.message || cause).slice(0, 200));
    return NextResponse.json({ error: "Could not send just now. Please try again in a minute." }, { status: 502 });
  }
}
