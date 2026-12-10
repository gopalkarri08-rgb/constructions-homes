import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { photoExt, PUNCH_MAX_BYTES, PUNCH_TYPES } from "@/lib/punch";
import { PHOTO_BUCKET } from "@/lib/records";
import { createAdminClient } from "@/lib/supabase/admin";

const ID = /^[0-9a-f-]{36}$/;
const TOKEN = /^[A-Za-z0-9_-]{20,40}$/;
const hits = new Map();

function allowed(key) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length <= 60;
}

/**
 * The builder marks an item fixed from the shared link: a note and an optional photo.
 * No account: the link token is the permission, and it only reaches that owner's punch list.
 */
export async function POST(request) {
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Send the form again." }, { status: 400 });
  const token = String(form.get("token") || "");
  const itemId = String(form.get("itemId") || "");
  if (!TOKEN.test(token) || !ID.test(itemId)) return NextResponse.json({ error: "This link is not valid." }, { status: 400 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowed(`${ip}:${token}`)) return NextResponse.json({ error: "Too many updates. Try again in a few minutes." }, { status: 429 });

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "Not available right now." }, { status: 503 });
  const { data: share } = await admin.from("punch_shares").select("user_id, revoked").eq("token", token).maybeSingle();
  if (!share || share.revoked) return NextResponse.json({ error: "This link is not valid, or the owner turned it off." }, { status: 404 });
  const { data: item } = await admin.from("punch_items").select("id, status, builder_photo_path").eq("id", itemId).eq("user_id", share.user_id).maybeSingle();
  if (!item) return NextResponse.json({ error: "That item is no longer on the list." }, { status: 404 });
  if (item.status === "verified") return NextResponse.json({ error: "The owner already confirmed this one." }, { status: 409 });

  const undo = form.get("undo") === "1";
  if (undo) {
    await admin.from("punch_items").update({ status: "open", fixed_at: null }).eq("id", itemId);
    return NextResponse.json({ ok: true, status: "open" });
  }

  const note = String(form.get("note") || "").trim().slice(0, 1000) || null;
  let photoPath = item.builder_photo_path;
  const file = form.get("photo");
  if (file && typeof file !== "string" && file.size) {
    if (!PUNCH_TYPES.has(file.type)) return NextResponse.json({ error: "Use a JPEG, PNG or WebP photo." }, { status: 400 });
    if (file.size > PUNCH_MAX_BYTES) return NextResponse.json({ error: "That photo is too large." }, { status: 400 });
    const path = `${share.user_id}/punch/builder-${randomUUID()}.${photoExt(file.type)}`;
    const up = await admin.storage.from(PHOTO_BUCKET).upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type });
    if (up.error) return NextResponse.json({ error: "Could not save the photo. Try again." }, { status: 503 });
    if (item.builder_photo_path) await admin.storage.from(PHOTO_BUCKET).remove([item.builder_photo_path]);
    photoPath = path;
  }
  const { error } = await admin
    .from("punch_items")
    .update({ status: "fixed", fixed_at: new Date().toISOString(), builder_note: note, builder_photo_path: photoPath })
    .eq("id", itemId);
  if (error) return NextResponse.json({ error: "Could not save. Try again." }, { status: 503 });
  return NextResponse.json({ ok: true, status: "fixed" });
}
