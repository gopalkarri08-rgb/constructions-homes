import { NextResponse } from "next/server";
import { validUnsubscribe } from "@/lib/email/send";
import { createAdminClient } from "@/lib/supabase/admin";

async function unsubscribe(request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("u");
  const token = url.searchParams.get("t");
  if (!validUnsubscribe(userId, token)) return null;
  const admin = createAdminClient();
  if (!admin) return null;
  await admin.from("profiles").update({ weekly_email: false }).eq("id", userId);
  return true;
}

/** One-click unsubscribe from mail clients. */
export async function POST(request) {
  return (await unsubscribe(request)) ? new NextResponse(null, { status: 200 }) : new NextResponse(null, { status: 400 });
}

/** Unsubscribe link in the email body. */
export async function GET(request) {
  const ok = await unsubscribe(request);
  const body = ok
    ? "You are unsubscribed from the weekly email. You can turn it back on from your Account page."
    : "This unsubscribe link is not valid. You can turn the weekly email off from your Account page.";
  return new NextResponse(
    `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:0 20px;color:#0f2233"><h1 style="font-size:22px">Constructions.homes</h1><p>${body}</p><p><a href="/account" style="color:#c2410c">Go to your account</a></p></body>`,
    { status: ok ? 200 : 400, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}
