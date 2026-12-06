import { NextResponse } from "next/server";
import { BYS_SLUG, isBysItem } from "@/content/before-you-sign";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

/** Saves ticks on the free Before-you-sign checklist for any signed-in user. */
export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Accounts are not connected yet." }, { status: 503 });
  }
  const viewer = await getViewer();
  if (!viewer.user) {
    return NextResponse.json({ error: "Create a free account to save your progress." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const { subStageSlug, itemSlug } = body;
  if (!isBysItem(subStageSlug, itemSlug)) {
    return NextResponse.json({ error: "That item is not in the checklist." }, { status: 400 });
  }
  const supabase = await createClient();
  const { error } = await supabase.from("user_item_checks").upsert(
    {
      user_id: viewer.user.id,
      stage_slug: BYS_SLUG,
      sub_stage_slug: subStageSlug,
      item_slug: itemSlug,
      checked: Boolean(body.checked),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,stage_slug,sub_stage_slug,item_slug" },
  );
  if (error) {
    return NextResponse.json({ error: "The tick could not be saved." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
