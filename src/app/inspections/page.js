import Container from "@/components/Container";
import InspectionRow from "@/components/member/InspectionRow";
import Upsell from "@/components/member/Upsell";
import { Eyebrow } from "@/components/ui";
import { publicStages } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getInspections } from "@/lib/records";
import { InspectionNotice, WhoToCall } from "@/components/member/HouseFit";
import { buildProfile, projectStages } from "@/lib/build-profile";
import { getProject } from "@/lib/project";

export const metadata = pageMeta({
  title: "Inspections",
  description: "Track each city inspection on your build: date, result and corrections.",
  path: "/inspections",
});

export default async function InspectionsPage() {
  const { viewer, paid } = await requireMember("/inspections");
  const [rows, { project }] = await Promise.all([
    paid ? getInspections(viewer.user.id) : Promise.resolve([]),
    getProject(viewer.user.id),
  ]);
  const profile = buildProfile(project);
  const privateOnly = profile && profile.inspections !== "state";
  const byStage = new Map(rows.map((row) => [row.stage_slug, row]));
  // Only the stages in this project, plus any stage that already has a record.
  const included = new Set(projectStages(project).filter((entry) => entry.included).map((entry) => entry.slug));
  const stages = publicStages.filter((stage) => !project || included.has(stage.slug) || byStage.has(stage.slug));

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Inspections</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Record the date and result of each inspection{privateOnly ? ", whether the city does it or a private inspector you hire" : ""}. A
        failed or partial result usually means corrections, so hold the next payment until the re-inspection passes.
        Your building department&apos;s list may differ.
      </p>
      <InspectionNotice profile={profile} className="mt-5 max-w-3xl" />
      <WhoToCall project={project} className="mt-5 max-w-3xl" />
      <div className="mt-8">
        {!paid ? (
          <Upsell title="Keep every inspection on record" text="Dates, results and corrections for each stage, in one place and in your final report. Included in every paid plan." />
        ) : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-ink-soft">
            {stages.map((stage) => (
              <InspectionRow key={stage.slug} stage={stage} initial={byStage.get(stage.slug)} />
            ))}
          </ul>
        )}
      </div>
    </Container>
  );
}
