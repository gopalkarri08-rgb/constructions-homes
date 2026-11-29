import Link from "next/link";
import { notFound } from "next/navigation";
import AssistantPanel from "@/components/guide/AssistantPanel";
import InfoStrip from "@/components/guide/InfoStrip";
import ItemBoard from "@/components/guide/ItemBoard";
import ItemTick from "@/components/guide/ItemTick";
import ProductOptions from "@/components/guide/ProductOptions";
import MemberColumn from "@/components/guide/MemberColumn";
import LockedStage from "@/components/LockedStage";
import { checkKey } from "@/lib/check-key";
import { loadGuide } from "@/lib/guide";
import { pageMeta } from "@/lib/meta";
import { projectLine } from "@/lib/project-options";
import { getPublicStage } from "@/data/stages-public";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const stage = getPublicStage(slug);
  return pageMeta({
    title: stage ? stage.title : "Stage",
    description: stage ? stage.teaser : "A construction stage on Constructions.homes.",
    path: `/stage/${slug}`,
  });
}

export default async function ItemPage({ params }) {
  const { slug, subSlug, itemSlug } = await params;
  const guide = await loadGuide(slug);
  if (guide.missing) notFound();
  if (!guide.entitled) {
    return (
      <LockedStage
        stage={guide.preview}
        signedIn={Boolean(guide.viewer.user)}
        ordersReady={guide.payments.orders}
        monthlyReady={guide.payments.monthly}
      />
    );
  }

  const found = guide.content.getItem(slug, subSlug, itemSlug);
  if (!found) notFound();
  const checked = guide.checks.keys.has(checkKey(subSlug, itemSlug));

  return (
    <MemberColumn
      back={{ href: `/stage/${slug}/${subSlug}`, label: "Back" }}
      kicker={found.subStage.title}
      title={found.item.title}
      note={projectLine(guide.project)}
      lede={found.subStage.timeHint || null}
      crumbs={[
        { href: "/dashboard", label: "Your stages" },
        { href: `/stage/${slug}`, label: guide.preview.title },
        { href: `/stage/${slug}/${subSlug}`, label: found.subStage.title },
        { label: found.item.title },
      ]}
      assistant={
        <AssistantPanel
          stageSlug={slug}
          subStageSlug={subSlug}
          itemSlug={itemSlug}
          scopeLabel={`${guide.preview.title} · ${found.subStage.title} · ${found.item.title}`}
        />
      }
    >
      <InfoStrip />
      <div className="mb-6 flex min-h-11 items-center gap-2 rounded-2xl border border-[#9dccb0]/30 bg-[#9dccb0]/10 px-2">
        <ItemTick
          stageSlug={slug}
          subStageSlug={subSlug}
          itemSlug={itemSlug}
          initial={checked}
          label={`Mark ${found.item.title} as verified`}
        />
        <span className="text-sm text-cream">Verified on site</span>
      </div>
      <ItemBoard
        storageKey={`item-check:${slug}:${subSlug}:${itemSlug}`}
        what={found.item.what}
        best={found.item.best}
        minimum={found.item.minimum}
        howToCheck={found.item.howToCheck}
        redFlags={found.item.redFlags}
        questions={found.item.questions}
      />
      <div className="mt-6">
        <ProductOptions itemSlug={itemSlug} project={guide.project} />
      </div>
      <nav className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between" aria-label="Other items">
        {found.previous ? (
          <Link href={`/stage/${slug}/${subSlug}/${found.previous.slug}`} className="text-sm text-gold">
            ← {found.previous.title}
          </Link>
        ) : (
          <span />
        )}
        {found.next ? (
          <Link href={`/stage/${slug}/${subSlug}/${found.next.slug}`} className="text-sm text-gold sm:text-right">
            {found.next.title} →
          </Link>
        ) : null}
      </nav>
    </MemberColumn>
  );
}
