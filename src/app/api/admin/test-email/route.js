import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { emailConfigured } from "@/lib/email/send";
import { sendWeeklyEmail } from "@/lib/email/weekly";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

/** Sends the weekly email to the signed-in admin only, to check email setup. */
export async function POST() {
  const viewer = await getViewer();
  if (!viewer.user || !isAdmin(viewer.user)) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  if (!emailConfigured()) return NextResponse.json({ error: "RESEND_API_KEY or EMAIL_FROM is not set in Vercel." }, { status: 503 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY is not set." }, { status: 503 });
  try {
    await sendWeeklyEmail(admin, { id: viewer.user.id, name: viewer.profile?.name }, { force: true, to: viewer.user.email });
    return NextResponse.json({ ok: true, to: viewer.user.email });
  } catch (error) {
    return NextResponse.json({ error: String(error?.message || error).slice(0, 300) }, { status: 502 });
  }
}
