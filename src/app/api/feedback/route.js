import { NextResponse } from "next/server";
import { isStageSlug } from "@/data/stages-public";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

/** A signed-in owner reports a problem with a check. Read in /admin. */
export async function POST(request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Accounts are not connected yet." }, { status: 503 });
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const message = String(body.message ?? "").trim().slice(0, 1000);
  if (message.length < 5) return NextResponse.json({ error: "Add a few words." }, { status: 400 });
  const supabase = await createClient();
  const { error } = await supabase.from("content_reports").insert({
    user_id: viewer.user.id,
    stage_slug: isStageSlug(body.stage_slug) ? body.stage_slug : null,
    item_slug: String(body.item_slug ?? "").slice(0, 80) || null,
    message,
  });
  return error ? NextResponse.json({ error: "Could not send." }, { status: 503 }) : NextResponse.json({ ok: true });
}
