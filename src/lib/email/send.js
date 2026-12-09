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
