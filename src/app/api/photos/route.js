import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getItem } from "@/content";
import { isStageSlug } from "@/data/stages-public";
import { hasPaidAccess, membershipCoversStage } from "@/lib/access";
import { buildMemberContext } from "@/lib/assist/context";
import { assist, assistConfigured } from "@/lib/assist/provider";
import { checkAiLimit, recordAiUsage } from "@/lib/assist/usage";
import { PHOTO_BUCKET } from "@/lib/records";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const maxDuration = 60;

const TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 4 * 1024 * 1024;

async function gate(stageSlug) {
  if (!isSupabaseConfigured()) return { error: "Accounts are not connected yet.", status: 503 };
  const viewer = await getViewer();
  if (!viewer.user) return { error: "Log in to add photos.", status: 401 };
  if (!hasPaidAccess(viewer.memberships)) {
    return { error: "Photo review comes with a paid plan.", status: 403 };
  }
  if (stageSlug && (!isStageSlug(stageSlug) || !membershipCoversStage(viewer.memberships, stageSlug))) {
    return { error: "This stage is not open on your plan.", status: 403 };
  }
  return { viewer };
}

const WALLS = new Set(["north", "east", "south", "west", "ceiling", "floor", "exterior"]);

function reviewPrompt(item, caption, room, wall) {
  const target = item ? `the check "${item.title}"` : "this stage";
  return [
    `Review this site photo for ${target}.`,
    caption ? `The homeowner's note: "${caption}".` : "",
    room || wall ? `Location: ${[room, wall ? (["north", "east", "south", "west"].includes(wall) ? `${wall} wall` : wall) : ""].filter(Boolean).join(", ")}.` : "",
    "Reply in four short parts with these headings:",
    "What I can see: (plain description of the visible work)",
    "Looks right / worth checking: (compare with the guidance; never say it passes code)",
    "Can't tell from this photo: (what is hidden or out of frame, and what photo to take next)",
    "Ask your builder: (one or two specific questions)",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(request) {
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Send the photo as a form upload." }, { status: 400 });

  const stageSlug = String(form.get("stageSlug") || "");
  const subStageSlug = String(form.get("subStageSlug") || "") || null;
  const itemSlug = String(form.get("itemSlug") || "") || null;
  const caption = String(form.get("caption") || "").trim().slice(0, 300) || null;
  const room = String(form.get("room") || "").trim().slice(0, 60) || null;
  const wall = WALLS.has(String(form.get("wall") || "")) ? String(form.get("wall")) : null;
  const file = form.get("file");

  const access = await gate(stageSlug);
  if (access.error) return NextResponse.json({ error: access.error }, { status: access.status });
  const { viewer } = access;

  const item = itemSlug ? getItem(stageSlug, subStageSlug, itemSlug)?.item ?? null : null;
  if (itemSlug && !item) return NextResponse.json({ error: "That check is not in the guide." }, { status: 400 });
  if (!file || typeof file === "string" || !file.size) {
    return NextResponse.json({ error: "Choose a photo first." }, { status: 400 });
  }
  if (!TYPES.has(file.type)) return NextResponse.json({ error: "Use a JPEG, PNG or WebP photo." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "That photo is too large. Try again." }, { status: 400 });

  if (assistConfigured()) {
    const limit = await checkAiLimit(viewer.user.id, "photo");
    if (!limit.ok) return NextResponse.json({ error: limit.message }, { status: 429 });
  }

  const supabase = await createClient();
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const path = `${viewer.user.id}/${stageSlug}/${randomUUID()}.${ext}`;

  const upload = await supabase.storage.from(PHOTO_BUCKET).upload(path, bytes, { contentType: file.type });
  if (upload.error) {
    console.error("photo upload failed", upload.error.message);
    return NextResponse.json({ error: "The photo could not be saved. Try again." }, { status: 503 });
  }

  const configured = assistConfigured();
  const { data: row, error } = await supabase
    .from("photos")
    .insert({
      user_id: viewer.user.id,
      stage_slug: stageSlug,
      sub_stage_slug: subStageSlug,
      item_slug: itemSlug,
      storage_path: path,
      caption,
      room,
      wall,
      ai_status: configured ? "pending" : "off",
    })
    .select("id")
    .single();
  if (error) {
    await supabase.storage.from(PHOTO_BUCKET).remove([path]);
    return NextResponse.json({ error: "The photo could not be saved. Try again." }, { status: 503 });
  }

  if (configured) {
    const result = await assist({
    language: viewer.profile?.language,
      context: await buildMemberContext(viewer.user.id, stageSlug, subStageSlug, itemSlug),
      message: reviewPrompt(item, caption, room, wall),
      image: { base64: bytes.toString("base64"), mediaType: file.type, size: bytes.length },
      kind: "photo",
    });
    if (result.reply) await recordAiUsage(viewer.user.id, "photo", result.model);
    await supabase
      .from("photos")
      .update(result.reply ? { ai_status: "done", ai_comment: result.reply } : { ai_status: "error", ai_comment: result.error })
      .eq("id", row.id);
  }

  return NextResponse.json({ ok: true, id: row.id });
}

export async function DELETE(request) {
  const id = new URL(request.url).searchParams.get("id");
  const access = await gate(null);
  if (access.error) return NextResponse.json({ error: access.error }, { status: access.status });
  const supabase = await createClient();
  const { data: row } = await supabase
    .from("photos")
    .select("id, storage_path")
    .eq("id", id)
    .eq("user_id", access.viewer.user.id)
    .maybeSingle();
  if (!row) return NextResponse.json({ error: "Photo not found." }, { status: 404 });
  await supabase.storage.from(PHOTO_BUCKET).remove([row.storage_path]);
  await supabase.from("photos").delete().eq("id", row.id);
  return NextResponse.json({ ok: true });
}
