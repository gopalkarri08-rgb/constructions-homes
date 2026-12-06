import { NextResponse } from "next/server";
import { getStageContent, getSubStage, getItem } from "@/content";
import { isStageSlug } from "@/data/stages-public";
import { hasPaidAccess, membershipCoversStage } from "@/lib/access";
import { assist } from "@/lib/assist/provider";
import { getViewer } from "@/lib/session";

export async function POST(request) {
  const viewer = await getViewer();
  if (!viewer.configured) {
    return NextResponse.json({ reply: "AI assistant coming soon" });
  }
  if (!viewer.user) {
    return NextResponse.json({ error: "Log in to use the assistant." }, { status: 401 });
  }

  const form = await request.formData();
  const stageSlug = String(form.get("stageSlug") || "");
  const subStageSlug = String(form.get("subStageSlug") || "");
  const itemSlug = String(form.get("itemSlug") || "");
  const message = String(form.get("message") || "").trim();
  const image = form.get("image");
  const audio = form.get("audio");

  if (!isStageSlug(stageSlug) || !membershipCoversStage(viewer.memberships, stageSlug)) {
    return NextResponse.json({ error: "This stage is not open on your plan." }, { status: 403 });
  }
  if (!hasPaidAccess(viewer.memberships)) {
    return NextResponse.json({
      error: "The photo assistant comes with a paid plan. The free stage includes everything else.",
    });
  }
  if (!message && !image && !audio) {
    return NextResponse.json({ error: "Add a note, a photo, or a voice clip." }, { status: 400 });
  }

  const stage = getStageContent(stageSlug);
  if (!stage) {
    return NextResponse.json({ error: "Unknown stage." }, { status: 400 });
  }
  if (subStageSlug && !getSubStage(stageSlug, subStageSlug)) {
    return NextResponse.json({ error: "Unknown sub-stage." }, { status: 400 });
  }
  if (itemSlug && !getItem(stageSlug, subStageSlug, itemSlug)) {
    return NextResponse.json({ error: "Unknown item." }, { status: 400 });
  }

  const hasImage = Boolean(image && typeof image === "object" && image.size);
  if (!message && !hasImage) {
    return NextResponse.json({
      error: "Voice notes are not supported yet. Type your question or add a photo.",
    });
  }

  let photo = null;
  if (hasImage) {
    const mediaType = image.type || "image/jpeg";
    if (!/^image\/(jpeg|png|webp|gif)$/.test(mediaType)) {
      return NextResponse.json({ error: "Use a JPEG, PNG or WebP photo." }, { status: 400 });
    }
    const bytes = Buffer.from(await image.arrayBuffer());
    photo = { base64: bytes.toString("base64"), mediaType, size: bytes.length };
  }

  const result = await assist({
    context: buildContext(stageSlug, subStageSlug, itemSlug),
    message,
    image: photo,
  });

  return NextResponse.json(result);
}

function buildContext(stageSlug, subStageSlug, itemSlug) {
  const stage = getStageContent(stageSlug);
  const lines = [];
  const brief = stage.brief;
  lines.push(`Stage: ${stageSlug}`);
  lines.push(`What happens: ${brief.happens}`);
  lines.push(`Best practice: ${brief.best}`);
  lines.push(`Minimum acceptable: ${brief.minimum}`);
  lines.push(`Checklist: ${brief.checklist.join(" | ")}`);
  lines.push(`Red flags: ${brief.redFlags.join(" | ")}`);
  if (subStageSlug) {
    const found = getSubStage(stageSlug, subStageSlug);
    if (found) {
      lines.push(`Step: ${found.subStage.title}. ${found.subStage.summary}`);
      const items = itemSlug
        ? found.subStage.items.filter((entry) => entry.slug === itemSlug)
        : found.subStage.items;
      for (const entry of items) {
        lines.push(
          `Item: ${entry.title}. ${entry.what} Best: ${entry.best} Minimum: ${entry.minimum} ` +
            `How to check: ${entry.howToCheck.join("; ")}. Red flags: ${entry.redFlags.join("; ")}.`,
        );
      }
    }
  }
  return lines.join("\n");
}
