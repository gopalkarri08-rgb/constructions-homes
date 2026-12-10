import "server-only";
import { randomBytes } from "node:crypto";
import { PHOTO_BUCKET } from "@/lib/records";

export const PUNCH_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
export const PUNCH_MAX_BYTES = 8 * 1024 * 1024;

export function newPunchToken() {
  return randomBytes(18).toString("base64url");
}

export function photoExt(type) {
  return type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
}

/** Punch items with short-lived photo links. `client` is the owner's client or the service client. */
export async function loadPunchItems(client, userId) {
  const { data: rows } = await client
    .from("punch_items")
    .select("id, title, location, stage_slug, item_key, owner_note, photo_path, status, builder_note, builder_photo_path, fixed_at, verified_at, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  const items = rows ?? [];
  const paths = items.flatMap((row) => [row.photo_path, row.builder_photo_path]).filter(Boolean);
  const urls = new Map();
  if (paths.length) {
    const { data } = await client.storage.from(PHOTO_BUCKET).createSignedUrls(paths, 60 * 60);
    for (const entry of data ?? []) if (entry.signedUrl) urls.set(entry.path, entry.signedUrl);
  }
  return items.map((row) => ({
    ...row,
    photo_url: row.photo_path ? urls.get(row.photo_path) || null : null,
    builder_photo_url: row.builder_photo_path ? urls.get(row.builder_photo_path) || null : null,
  }));
}
