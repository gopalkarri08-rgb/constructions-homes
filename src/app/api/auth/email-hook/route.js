import crypto from "crypto";
import { NextResponse } from "next/server";
import { authEmails } from "@/lib/email/auth-emails";
import { emailConfigured, sendEmail } from "@/lib/email/send";

export const dynamic = "force-dynamic";

/**
 * Supabase Auth "Send Email" hook. Supabase signs each call (Standard Webhooks) with the
 * secret in SEND_EMAIL_HOOK_SECRET ("v1,whsec_..."); we send the email through Resend.
 */
function verify(headers, body) {
  // One secret per Supabase project; while moving between projects both can be listed, separated by a space.
  const secrets = (process.env.SEND_EMAIL_HOOK_SECRET || "").split(/\s+/).filter(Boolean);
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  const signatures = headers.get("webhook-signature") || "";
  if (!secrets.length || !id || !timestamp) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  return secrets.some((raw) => {
    const key = Buffer.from(raw.replace(/^v1,/, "").replace(/^whsec_/, ""), "base64");
    const expected = Buffer.from(crypto.createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest("base64"));
    return signatures.split(" ").some((part) => {
      const [version, signature] = part.split(",");
      const given = Buffer.from(signature || "");
      return version === "v1" && given.length === expected.length && crypto.timingSafeEqual(given, expected);
    });
  });
}

const fail = (status, message) => NextResponse.json({ error: { http_code: status, message } }, { status });

export async function POST(request) {
  const body = await request.text();
  if (!verify(request.headers, body)) return fail(401, "Invalid signature");
  if (!emailConfigured()) return fail(500, "Email sending is not configured");
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return fail(400, "Bad payload");
  }
  try {
    for (const email of authEmails(payload)) {
      if (email.to) await sendEmail(email);
    }
    return NextResponse.json({});
  } catch (cause) {
    console.error("auth email failed", payload?.email_data?.email_action_type, String(cause?.message || cause).slice(0, 200));
    return fail(500, "Could not send the email. Try again in a minute.");
  }
}
