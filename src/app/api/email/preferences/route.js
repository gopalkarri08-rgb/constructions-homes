import { NextResponse } from "next/server";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

/** Turn the weekly email on or off for the signed-in member. */
export async function POST(request) {
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  const { weekly } = await request.json().catch(() => ({}));
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "Not available yet." }, { status: 503 });
  const { error } = await admin.from("profiles").update({ weekly_email: Boolean(weekly) }).eq("id", viewer.user.id);
  return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
}
