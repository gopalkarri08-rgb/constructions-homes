import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { hasPaidAccess } from "@/lib/access";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

async function member() {
  if (!isSupabaseConfigured()) return { error: "Accounts are not connected yet.", status: 503 };
  const viewer = await getViewer();
  if (!viewer.user) return { error: "Log in first.", status: 401 };
  if (!hasPaidAccess(viewer.memberships)) return { error: "Sharing comes with a paid plan.", status: 403 };
  return { viewer };
}

/** Create a read-only share link for the member's report. */
export async function POST(request) {
  const access = await member();
  if (access.error) return NextResponse.json({ error: access.error }, { status: access.status });
  const body = await request.json().catch(() => ({}));
  const supabase = await createClient();
  const { count } = await supabase
    .from("report_shares")
    .select("token", { count: "exact", head: true })
    .eq("user_id", access.viewer.user.id)
    .eq("revoked", false);
  if ((count ?? 0) >= 10) return NextResponse.json({ error: "Turn off an old link first (10 active at most)." }, { status: 400 });
  const token = randomBytes(18).toString("base64url");
  const { error } = await supabase.from("report_shares").insert({
    token,
    user_id: access.viewer.user.id,
    label: String(body.label || "").trim().slice(0, 80) || null,
  });
  return error ? NextResponse.json({ error: "Could not create the link." }, { status: 503 }) : NextResponse.json({ ok: true, token });
}

/** Turn a link off. */
export async function PATCH(request) {
  const access = await member();
  if (access.error) return NextResponse.json({ error: access.error }, { status: access.status });
  const { token } = await request.json().catch(() => ({}));
  const supabase = await createClient();
  const { error } = await supabase
    .from("report_shares")
    .update({ revoked: true })
    .eq("token", String(token || ""))
    .eq("user_id", access.viewer.user.id);
  return error ? NextResponse.json({ error: "Could not turn it off." }, { status: 503 }) : NextResponse.json({ ok: true });
}
