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

const WALL_ORDER = ["north", "east", "south", "west", "ceiling", "floor", "exterior"];
const WALL_LABEL = { north: "North wall", east: "East wall", south: "South wall", west: "West wall", ceiling: "Ceiling", floor: "Floor", exterior: "Exterior" };

export default async function DiaryPage({ searchParams }) {
  const view = (await searchParams)?.view === "room" ? "room" : "stage";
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

  const stageOf = Object.fromEntries(publicStages.map((stage) => [stage.slug, stage]));
  const roomNames = [...new Set(photos.map((photo) => photo.room?.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const byRoom = [...roomNames, null]
    .map((room) => ({
      room,
      walls: [...WALL_ORDER, null]
        .map((wall) => ({
          wall,
          photos: photos
            .filter((photo) => (photo.room?.trim() || null) === room && (photo.wall || null) === wall)
            .sort((a, b) => a.created_at.localeCompare(b.created_at)),
        }))
        .filter((group) => group.photos.length),
    }))
    .filter((group) => group.walls.length);
  const tab = (id, label) => (
    <Link
      href={id === "room" ? "/diary?view=room" : "/diary"}
      aria-current={view === id ? "page" : undefined}
      className={`rounded-md px-3 py-1.5 text-sm font-semibold ${view === id ? "bg-panel text-cream" : "text-cream-dim hover:text-cream"}`}
    >
      {label}
    </Link>
  );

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
        ) : view === "room" ? (
          <div className="space-y-10">
            <div className="no-print flex gap-1">{tab("stage", "By stage")}{tab("room", "By room and wall")}</div>
            <p className="text-sm text-cream-dim">
              Oldest first, so you can see what is behind each wall before it was closed. Tag the room and wall when you
              add a photo.
            </p>
            {byRoom.map(({ room, walls }) => (
              <section key={room || "none"} className="break-inside-avoid">
                <h2 className="font-display text-xl font-bold text-cream">{room || "No room tagged"}</h2>
                {walls.map(({ wall, photos: list }) => (
                  <div key={wall || "none"} className="mt-4">
                    <p className="text-sm font-semibold text-gold">{wall ? WALL_LABEL[wall] : "No wall tagged"}</p>
                    <div className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {list.map((photo) => (
                        <div key={photo.id} className="break-inside-avoid">
                          <p className="mb-1.5 text-xs font-semibold text-cream">Stage {stageOf[photo.stage_slug]?.id}: {stageOf[photo.stage_slug]?.title}</p>
                          <PhotoCard photo={photo} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            <div className="no-print flex gap-1">{tab("stage", "By stage")}{tab("room", "By room and wall")}</div>
            {byStage.map(({ stage, photos: list }) => (
              <section key={stage.slug} className="break-inside-avoid">
                <h2 className="flex items-baseline gap-3 font-display text-xl font-bold text-cream">
                  <span className="text-sm font-semibold text-gold">Stage {stage.id}</span>
                  {stage.title}
                  <span className="text-sm font-normal text-cream-dim">{list.length} {list.length === 1 ? "photo" : "photos"}</span>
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
