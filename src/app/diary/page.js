import Link from "next/link";
import { Camera } from "lucide-react";
import Container from "@/components/Container";
import { PhotoCard } from "@/components/member/ItemPhotos";
import Upsell from "@/components/member/Upsell";
import PrintButton from "@/components/PrintButton";
import { btnSecondary, card, Eyebrow } from "@/components/ui";
import { getItem } from "@/content";
import { publicStages } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getPhotos } from "@/lib/records";

export const metadata = pageMeta({
  title: "Photo diary",
  description: "Every site photo from your build, by stage and date, with its review.",
  path: "/diary",
});

export default async function DiaryPage() {
  const { viewer, paid } = await requireMember("/diary");
  const photos = paid ? await getPhotos(viewer.user.id) : [];
  const byStage = publicStages
    .map((stage) => ({
      stage,
      photos: photos
        .filter((photo) => photo.stage_slug === stage.slug)
        .map((photo) => ({
          ...photo,
          itemTitle: photo.item_slug ? getItem(photo.stage_slug, photo.sub_stage_slug, photo.item_slug)?.item.title : null,
        })),
    }))
    .filter((group) => group.photos.length);

  return (
    <Container className="py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Records</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Photo diary</h1>
          <p className="mt-2 max-w-2xl text-cream-dim">
            Every photo you have added, by stage and date, with its review. Keep it for warranty claims,
            disputes and resale.
          </p>
        </div>
        {paid && photos.length ? <PrintButton className={btnSecondary} /> : null}
      </div>

      <div className="mt-8">
        {!paid ? (
          <Upsell title="Keep a photo record of your build" text="Add photos to any check, get an AI review, and keep a dated diary you can download. Included in every paid plan." />
        ) : !byStage.length ? (
          <div className={`${card} p-8 text-center`}>
            <Camera className="mx-auto h-8 w-8 text-gold" aria-hidden />
            <p className="mt-3 font-semibold text-cream">No photos yet</p>
            <p className="mt-1 text-sm text-cream-dim">Open a stage, expand a check and tap “Add photo for review”.</p>
            <Link href="/dashboard" className={`${btnSecondary} mt-5`}>Go to my build</Link>
          </div>
        ) : (
          <div className="space-y-10">
            {byStage.map(({ stage, photos: list }) => (
              <section key={stage.slug} className="break-inside-avoid">
                <h2 className="flex items-baseline gap-3 font-display text-xl font-bold text-cream">
                  <span className="text-sm font-semibold text-gold">Stage {stage.id}</span>
                  {stage.title}
                  <span className="text-sm font-normal text-cream-dim">{list.length} photos</span>
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((photo) => (
                    <div key={photo.id} className="break-inside-avoid">
                      <p className="mb-1.5 text-xs font-semibold text-cream">{photo.itemTitle || "General stage photo"}</p>
                      <PhotoCard photo={photo} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
