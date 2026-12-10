import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isStageSlug } from "@/data/stages-public";
import { hasPaidAccess } from "@/lib/access";
import { newPunchToken, photoExt, PUNCH_MAX_BYTES, PUNCH_TYPES } from "@/lib/punch";
import { PHOTO_BUCKET } from "@/lib/records";
import { getViewer } from "@/lib/session";
import { createClient } from "@/lib/supabase/server";

const ID = /^[0-9a-f-]{36}$/;

function text(value, max) {
  const t = String(value ?? "").trim().slice(0, max);
  return t || null;
}

/** The owner's punch list: add, verify, reopen, delete items, and manage builder links. */
export async function POST(request) {
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  if (!hasPaidAccess(viewer.memberships)) return NextResponse.json({ error: "The punch list comes with a paid plan." }, { status: 403 });
  const supabase = await createClient();
  const userId = viewer.user.id;

  const isForm = (request.headers.get("content-type") || "").includes("multipart/form-data");
  const body = isForm ? Object.fromEntries((await request.formData().catch(() => new FormData())).entries()) : await request.json().catch(() => ({}));
  const action = String(body.action || "");

  if (action === "create") {
    const title = text(body.title, 200);
    if (!title) return NextResponse.json({ error: "Say what needs fixing." }, { status: 400 });
    let photoPath = null;
    const file = body.photo;
    if (file && typeof file !== "string" && file.size) {
      if (!PUNCH_TYPES.has(file.type)) return NextResponse.json({ error: "Use a JPEG, PNG or WebP photo." }, { status: 400 });
      if (file.size > PUNCH_MAX_BYTES) return NextResponse.json({ error: "That photo is too large." }, { status: 400 });
      photoPath = `${userId}/punch/${randomUUID()}.${photoExt(file.type)}`;
      const up = await supabase.storage.from(PHOTO_BUCKET).upload(photoPath, Buffer.from(await file.arrayBuffer()), { contentType: file.type });
      if (up.error) return NextResponse.json({ error: "Could not save the photo. Try again." }, { status: 503 });
    }
    const { data, error } = await supabase
      .from("punch_items")
      .insert({
        user_id: userId,
        title,
        location: text(body.location, 120),
        stage_slug: isStageSlug(body.stage_slug) ? body.stage_slug : null,
        item_key: text(body.item_key, 200),
        owner_note: text(body.owner_note, 1000),
        photo_path: photoPath,
      })
      .select("id")
      .single();
    if (error) return NextResponse.json({ error: "Could not add it. Try again." }, { status: 503 });
    return NextResponse.json({ ok: true, id: data.id });
  }

  if (["verify", "reopen", "delete"].includes(action)) {
    if (!ID.test(String(body.id))) return NextResponse.json({ error: "Unknown item." }, { status: 400 });
    if (action === "delete") {
      const { data: row } = await supabase.from("punch_items").select("photo_path, builder_photo_path").eq("id", body.id).eq("user_id", userId).maybeSingle();
      const { error } = await supabase.from("punch_items").delete().eq("id", body.id).eq("user_id", userId);
      if (error) return NextResponse.json({ error: "Could not delete." }, { status: 503 });
      const paths = [row?.photo_path, row?.builder_photo_path].filter(Boolean);
      if (paths.length) await supabase.storage.from(PHOTO_BUCKET).remove(paths);
      return NextResponse.json({ ok: true });
    }
    const patch =
      action === "verify"
        ? { status: "verified", verified_at: new Date().toISOString() }
        : { status: "open", verified_at: null, fixed_at: null };
    const { error } = await supabase.from("punch_items").update(patch).eq("id", body.id).eq("user_id", userId);
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (action === "share_create") {
    const token = newPunchToken();
    const { error } = await supabase.from("punch_shares").insert({ token, user_id: userId, label: text(body.label, 80) });
    return error ? NextResponse.json({ error: "Could not create the link." }, { status: 503 }) : NextResponse.json({ ok: true, token });
  }
  if (action === "share_revoke") {
    const { error } = await supabase.from("punch_shares").update({ revoked: true }).eq("token", String(body.token || "")).eq("user_id", userId);
    return error ? NextResponse.json({ error: "Could not turn it off." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
