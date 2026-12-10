import { NextResponse } from "next/server";
import { getItem } from "@/content";
import { hasPaidAccess } from "@/lib/access";
import { buildMemberContext } from "@/lib/assist/context";
import { assist, assistConfigured } from "@/lib/assist/provider";
import { checkAiLimit, recordAiUsage } from "@/lib/assist/usage";
import { PHOTO_BUCKET } from "@/lib/records";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const maxDuration = 90;

/** A detailed second look at a photo with the strongest model. Limited per month. */
export async function POST(request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Accounts are not connected yet." }, { status: 503 });
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  if (!hasPaidAccess(viewer.memberships)) {
    return NextResponse.json({ error: "Second opinions come with a paid plan." }, { status: 403 });
  }
  if (!assistConfigured()) return NextResponse.json({ error: "AI review is not switched on yet." }, { status: 503 });

  const { id } = await request.json().catch(() => ({}));
  const supabase = await createClient();
  const { data: photo } = await supabase
    .from("photos")
    .select("id, stage_slug, sub_stage_slug, item_slug, storage_path, caption, ai_comment, ai_second_opinion")
    .eq("id", id)
    .eq("user_id", viewer.user.id)
    .maybeSingle();
  if (!photo) return NextResponse.json({ error: "Photo not found." }, { status: 404 });
  if (photo.ai_second_opinion) return NextResponse.json({ ok: true });

  const limit = await checkAiLimit(viewer.user.id, "second_opinion");
  if (!limit.ok) return NextResponse.json({ error: limit.message }, { status: 429 });

  const { data: blob, error } = await supabase.storage.from(PHOTO_BUCKET).download(photo.storage_path);
  if (error || !blob) return NextResponse.json({ error: "Could not open the photo." }, { status: 503 });
  const bytes = Buffer.from(await blob.arrayBuffer());
  const mediaType = blob.type || "image/jpeg";
  const item = photo.item_slug ? getItem(photo.stage_slug, photo.sub_stage_slug, photo.item_slug)?.item : null;

  const result = await assist({
    language: viewer.profile?.language,
    kind: "second_opinion",
    context: await buildMemberContext(viewer.user.id, photo.stage_slug, photo.sub_stage_slug, photo.item_slug),
    message: [
      `Give a detailed second opinion on this site photo${item ? ` for the check "${item.title}"` : ""}.`,
      photo.caption ? `The homeowner's note: "${photo.caption}".` : "",
      photo.ai_comment ? `A first review said:\n${photo.ai_comment}\nConfirm, correct or add to it.` : "",
      "Use these headings: What I can see · Points to check closely · What this photo cannot show · Questions for the builder · Confidence.",
    ]
      .filter(Boolean)
      .join("\n"),
    image: { base64: bytes.toString("base64"), mediaType, size: bytes.length },
  });
  if (!result.reply) return NextResponse.json({ error: result.error || "The review did not finish." }, { status: 503 });

  await recordAiUsage(viewer.user.id, "second_opinion", result.model);
  await supabase.from("photos").update({ ai_second_opinion: result.reply }).eq("id", photo.id);
  return NextResponse.json({ ok: true });
}
