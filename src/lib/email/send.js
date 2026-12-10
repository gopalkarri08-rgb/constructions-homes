import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

/** Reserved test domains never receive mail; sending to them only adds bounces to our sender record. */
const UNDELIVERABLE = /\.(test|example|invalid|localhost)$/i;

/** Send one email through Resend's REST API. */
export async function sendEmail({ to, subject, html, text, headers, replyTo }) {
  const recipients = (Array.isArray(to) ? to : [to]).filter((address) => !UNDELIVERABLE.test(String(address).trim()));
  if (recipients.length === 0) return;
  to = Array.isArray(to) ? recipients : recipients[0];
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to, subject, html, text, headers, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(`Resend ${response.status}: ${data?.message || "send failed"}`);
  }
}

function secret() {
  return process.env.EMAIL_SIGNING_SECRET || process.env.CRON_SECRET || "";
}

/** Signed token so unsubscribe links cannot be forged for other users. */
export function unsubscribeToken(userId) {
  return createHmac("sha256", secret()).update(`unsub:${userId}`).digest("base64url");
}

export function validUnsubscribe(userId, token) {
  if (!secret() || !userId || !token) return false;
  const expected = Buffer.from(unsubscribeToken(userId));
  const given = Buffer.from(String(token));
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/** Signed token for any unsubscribe key, e.g. `lead:<id>`. */
export function signedToken(key) {
  return createHmac("sha256", secret()).update(key).digest("base64url");
}

export function validSignedToken(key, token) {
  if (!secret() || !key || !token) return false;
  const expected = Buffer.from(signedToken(key));
  const given = Buffer.from(String(token));
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/**
 * Postal address for marketing email footers (US CAN-SPAM requires one; a PO box or a
 * registered mail-receiving service works). Marketing email is not sent until it is set.
 */
export function postalAddress() {
  return (process.env.MAIL_POSTAL_ADDRESS || "").trim();
}

/** The shared email layout. bodyHtml is trusted HTML built by our own code. */
export function emailShell({ heading, subheading = "", bodyHtml, cta = null, footerHtml = "" }) {
  return `<!doctype html><html><body style="margin:0;background:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#0f2233">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#c2410c;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;margin:0">Constructions.homes</p>
<h1 style="font-size:22px;line-height:1.3;margin:10px 0 6px">${heading}</h1>
${subheading ? `<p style="color:#4b5b6b;margin:0 0 16px">${subheading}</p>` : ""}
<div style="font-size:15px;line-height:1.6">${bodyHtml}</div>
${cta ? `<p style="margin:22px 0 0"><a href="${cta.href}" style="display:inline-block;background:#c2410c;color:#fff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:8px">${cta.label}</a></p>` : ""}
<p style="color:#8a96a3;font-size:12px;line-height:1.5;margin:26px 0 0">${footerHtml}</p>
</div></body></html>`;
}
