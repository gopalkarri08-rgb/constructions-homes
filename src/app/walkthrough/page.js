import Container from "@/components/Container";
import Upsell from "@/components/member/Upsell";
import WalkthroughList from "@/components/member/WalkthroughList";
import { Eyebrow } from "@/components/ui";
import { stageFor } from "@/content";
import { getPublicStage } from "@/data/stages-public";
import { membershipCoversStage } from "@/lib/access";
import { projectStages } from "@/lib/build-profile";
import { checkKey } from "@/lib/check-key";
import { getStageChecks } from "@/lib/checks";
import { requireMember } from "@/lib/member-page";
import { getProject } from "@/lib/project";

export const metadata = { title: "Walkthrough", robots: { index: false, follow: false } };

const WALKS = [
  {
    id: "pre-drywall",
    title: "Pre-drywall walkthrough",
    when: "Book it after the rough-in inspections pass and before insulation and drywall. It is your last look inside the walls.",
    stages: ["framing", "dry-in", "mep-rough-in", "insulation-air-sealing"],
  },
  {
    id: "final",
    title: "Final walkthrough",
    when: "Before closing or the final payment. Write every item down, and hold back money until the list is done.",
    stages: ["drywall", "interior-finishes", "exterior-handover"],
  },
];

export default async function WalkthroughPage() {
  const { viewer, paid } = await requireMember("/walkthrough");
  const { project } = await getProject(viewer.user.id);
  const included = new Set(projectStages(project).filter((e) => e.included).map((e) => e.slug));

  const walks = [];
  if (paid) {
    for (const walk of WALKS) {
      const groups = [];
      for (const slug of walk.stages) {
        if (!included.has(slug) || !membershipCoversStage(viewer.memberships, slug)) continue;
        const checks = await getStageChecks(viewer.user.id, slug);
        const tree = stageFor(slug, project ?? null);
        const items = tree.subStages.flatMap((step) =>
          step.items.map((item) => ({
            stageSlug: slug,
            subStageSlug: step.slug,
            itemSlug: item.slug,
            title: item.title,
            look: item.howToCheck?.[0] || item.minimum || "",
            flag: item.redFlags?.[0] || "",
            done: checks.keys.has(checkKey(step.slug, item.slug)),
          })),
        );
        groups.push({ slug, title: getPublicStage(slug)?.title ?? slug, items });
      }
      walks.push({ ...walk, groups });
    }
  }

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>On site</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Walkthrough lists</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        One list on your phone for each walkthrough, pulled from every stage it covers. Tick what you see; add anything wrong to the punch list for your builder.
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="Walk the house with one list" text="Pre-drywall and final walkthrough lists built from your stages, with one tap to add a problem to the punch list. Included in every paid plan." />
        ) : (
          <WalkthroughList walks={walks} />
        )}
      </div>
    </Container>
  );
}
