import { notFound } from "next/navigation";
import StageWorkspace from "@/components/member/StageWorkspace";
import StageOverview from "@/components/StageOverview";
import { getPublicStage } from "@/data/stages-public";
import { loadGuide } from "@/lib/guide";
import { pageMeta } from "@/lib/meta";
import { requireCurrentTerms } from "@/lib/terms-gate";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const stage = getPublicStage(slug);
  if (!stage) {
    return pageMeta({ title: "Stage", description: "A construction stage on Constructions.homes.", path: `/stage/${slug}` });
  }
  return pageMeta({
    title: `${stage.title}: what to check when building a custom home`,
    description: `${stage.teaser} Inspection: ${stage.inspection}.`,
    path: `/stage/${stage.slug}`,
  });
}

export default async function StagePage({ params }) {
  const { slug } = await params;
  const guide = await loadGuide(slug);
  if (guide.missing) notFound();
  if (!guide.entitled) {
    return (
      <StageOverview
        stage={guide.preview}
        signedIn={Boolean(guide.viewer.user)}
        ordersReady={guide.payments.orders}
        monthlyReady={guide.payments.monthly}
        memberships={guide.viewer.memberships ?? []}
      />
    );
  }
  requireCurrentTerms(guide.viewer, `/stage/${slug}`);
  return <StageWorkspace guide={guide} />;
}
