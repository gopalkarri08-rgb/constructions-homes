import Container from "@/components/Container";
import InspectionRow from "@/components/member/InspectionRow";
import Upsell from "@/components/member/Upsell";
import { Eyebrow } from "@/components/ui";
import { publicStages } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getInspections } from "@/lib/records";

export const metadata = pageMeta({
  title: "Inspections",
  description: "Track each city inspection on your build: date, result and corrections.",
  path: "/inspections",
});

export default async function InspectionsPage() {
  const { viewer, paid } = await requireMember("/inspections");
  const rows = paid ? await getInspections(viewer.user.id) : [];
  const byStage = new Map(rows.map((row) => [row.stage_slug, row]));

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Inspections</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Record the date and result of each city inspection. A failed or partial result usually means
        corrections, so hold the next payment until the re-inspection passes. Your city&apos;s list may differ.
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="Keep every inspection on record" text="Dates, results and corrections for each stage, in one place and in your final report. Included in every paid plan." />
        ) : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-ink-soft">
            {publicStages.map((stage) => (
              <InspectionRow key={stage.slug} stage={stage} initial={byStage.get(stage.slug)} />
            ))}
          </ul>
        )}
      </div>
    </Container>
  );
}
