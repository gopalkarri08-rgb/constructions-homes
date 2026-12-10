import { notFound } from "next/navigation";
import Container from "@/components/Container";
import BuilderPunch from "@/components/BuilderPunch";
import { getPublicStage } from "@/data/stages-public";
import { loadPunchItems } from "@/lib/punch";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata = { title: "Punch list", robots: { index: false, follow: false } };

/** The page a builder opens from the owner's link. Shows only the punch list. */
export default async function BuilderPunchPage({ params }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{20,40}$/.test(token)) notFound();
  const admin = createAdminClient();
  if (!admin) notFound();
  const { data: share } = await admin.from("punch_shares").select("user_id, label, revoked").eq("token", token).maybeSingle();
  if (!share || share.revoked) notFound();
  const [items, { data: project }] = await Promise.all([
    loadPunchItems(admin, share.user_id),
    admin.from("projects").select("name, city, state").eq("user_id", share.user_id).maybeSingle(),
  ]);
  const visible = items.map(({ photo_path, builder_photo_path, item_key, ...rest }) => ({ ...rest, stage_title: getPublicStage(rest.stage_slug)?.title ?? null }));
  const open = visible.filter((i) => i.status === "open").length;
  return (
    <Container className="py-10 sm:py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Punch list</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream">
        {project?.name || "Items to fix"}
      </h1>
      <p className="mt-2 text-cream-dim">
        {[project?.city, project?.state].filter(Boolean).join(", ")}
        {project?.city || project?.state ? " · " : ""}
        {open} open {open === 1 ? "item" : "items"}. Mark each one fixed when it is done, with a note or a photo. The owner checks it and confirms.
      </p>
      <div className="mt-8">
        <BuilderPunch token={token} items={visible} />
      </div>
      <p className="mt-10 text-xs text-cream-dim">Shared from Constructions.homes. Only this list is visible through this link.</p>
    </Container>
  );
}
