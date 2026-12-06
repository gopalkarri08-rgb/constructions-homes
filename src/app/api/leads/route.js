import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const SOURCES = new Set(["before-you-sign-pdf"]);
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;

/** Stores an email from a lead form. Download is never blocked by a storage failure. */
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const source = String(body.source || "");
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!SOURCES.has(source)) {
    return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  }
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ ok: true, stored: false });
  const { error } = await admin
    .from("leads")
    .upsert({ email, source }, { onConflict: "email,source", ignoreDuplicates: true });
  if (error) console.error("lead insert failed", error.message);
  return NextResponse.json({ ok: true, stored: !error });
}
