import Link from "next/link";
import { ArrowRight, HardHat } from "lucide-react";
import Container from "@/components/Container";
import { Badge, card, Eyebrow } from "@/components/ui";
import { countStage, getStageContent } from "@/content";
import { publicStages } from "@/data/stages-public";
import { membershipCoversStage } from "@/lib/access";
import { pageMeta } from "@/lib/meta";
import { getViewer } from "@/lib/session";
import { getProject } from "@/lib/project";
import { projectStages } from "@/lib/build-profile";

export const metadata = pageMeta({
  title: "The stages of building a custom home",
  description:
    "Every stage of building a US custom home in order, from the contract to handover: what happens, the city inspection at each stage, and its share of the build cost.",
  path: "/stages",
});

function firstSentence(text) {
  const match = text.match(/^.*?[.!?](\s|$)/);
  return match ? match[0].trim() : text;
}

export default async function StagesPage() {
  const viewer = await getViewer();
  const { project } = viewer.user ? await getProject(viewer.user.id) : { project: null };
  const inProject = Object.fromEntries(projectStages(project).map((entry) => [entry.slug, entry.included]));
  const scoped = Boolean(project) && Object.values(inProject).some((included) => !included);

  return (
    <>
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-14 sm:py-16">
          <Eyebrow>The guide</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
            Every stage of your build, in order.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream-dim">
            Each stage page explains what happens, why it matters, how long it takes and which
            city inspection applies. Overviews are free for everyone.
          </p>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[1.2rem] before:top-6 before:w-px before:bg-line">
          <li className="relative flex gap-5">
            <span className="z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-white">0</span>
            {viewer.user ? (
              <Link href="/contract" className={`${card} lift flex flex-1 flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between`}>
                <div>
                  <p className="font-display text-lg font-bold text-cream">Contract and builder check</p>
                  <p className="mt-1 text-sm leading-6 text-cream-dim">Check the builder&apos;s license and insurance, and get the contract reviewed before work starts.</p>
                </div>
                <ArrowRight className="hidden h-5 w-5 shrink-0 text-gold sm:block" aria-hidden />
              </Link>
            ) : (
              <Link href="/before-you-sign" className={`${card} lift flex flex-1 flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between`}>
                <div>
                  <p className="font-display text-lg font-bold text-cream">Before you sign</p>
                  <p className="mt-1 text-sm leading-6 text-cream-dim">Compare builder bids and check the contract before any work starts.</p>
                </div>
                <Badge tone="free">Free online · email for the PDF</Badge>
              </Link>
            )}
          </li>
          {publicStages.map((stage) => {
            const counts = countStage(stage.slug, project);
            const outside = scoped && !inProject[stage.slug];
            const open = Boolean(viewer.user) && membershipCoversStage(viewer.memberships, stage.slug);
            const happens = firstSentence(getStageContent(stage.slug).brief.happens);
            return (
              <li key={stage.slug} className="relative flex gap-5">
                <span className="z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-soft text-sm font-bold tabular-nums text-cream">
                  {stage.id}
                </span>
                <Link href={`/stage/${stage.slug}`} className={`${card} lift flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-center ${outside ? "opacity-60" : ""}`}>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-lg font-bold text-cream">{stage.title}</p>
                      {outside ? <Badge>Not in your project</Badge> : open ? <Badge tone="free">Open</Badge> : stage.free ? <Badge tone="free">Free with account</Badge> : null}
                    </div>
                    <p className="mt-1 text-sm leading-6 text-cream-dim">{happens}</p>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-cream-dim">
                      <span className="inline-flex items-center gap-1.5">
                        <HardHat className="h-3.5 w-3.5 text-gold" aria-hidden /> {stage.inspection}
                      </span>
                      <span>{counts.subStages} steps · {counts.items} checks</span>
                      {project && project.construction_type === "major_renovation" ? null : <span>About {stage.costShare}% of build cost</span>}
                    </p>
                  </div>
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-gold sm:block" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ol>
      </Container>
    </>
  );
}
