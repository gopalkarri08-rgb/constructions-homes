import Container from "@/components/Container";
import PunchManager from "@/components/member/PunchManager";
import Upsell from "@/components/member/Upsell";
import { Eyebrow } from "@/components/ui";
import { publicStages, getPublicStage } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { loadPunchItems } from "@/lib/punch";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Punch list", robots: { index: false, follow: false } };

export default async function PunchListPage() {
  const { viewer, paid } = await requireMember("/punch-list");
  let items = [];
  let shares = [];
  if (paid) {
    const supabase = await createClient();
    const [loaded, { data }] = await Promise.all([
      loadPunchItems(supabase, viewer.user.id),
      supabase.from("punch_shares").select("token, label, revoked, created_at").eq("user_id", viewer.user.id).order("created_at"),
    ]);
    items = loaded.map((item) => ({ ...item, stage_title: getPublicStage(item.stage_slug)?.title ?? null }));
    shares = data ?? [];
  }
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");
  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Punch list</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Everything the builder still has to fix. Send them a link: they mark each item fixed, and you confirm it before it comes off the list.
        Hold the final payment until the list is done.
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="A punch list your builder can work from" text="Add items with photos, send your builder one link, and confirm each fix. Included in every paid plan." />
        ) : (
          <PunchManager items={items} shares={shares} stages={publicStages.map(({ slug, title }) => ({ slug, title }))} site={site} />
        )}
      </div>
    </Container>
  );
}
