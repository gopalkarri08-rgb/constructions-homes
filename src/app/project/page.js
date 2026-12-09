import { redirect } from "next/navigation";
import { requireCurrentTerms } from "@/lib/terms-gate";
import Container from "@/components/Container";
import ProjectForm from "@/components/ProjectForm";
import { publicStages } from "@/data/stages-public";
import { pageMeta } from "@/lib/meta";
import {
  ADDITION_TYPES,
  SCOPES,
  BUDGETS,
  BUILD_TYPES,
  CLIMATE_ZONES,
  FOUNDATIONS,
  STORIES,
  US_STATES,
  getProject,
} from "@/lib/project";
import { safeNext } from "@/lib/safe-next";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Your house",
  description: "Save the city, foundation, and budget so material options match this house.",
  path: "/project",
});

export default async function ProjectPage({ searchParams }) {
  const viewer = await getViewer();
  if (!viewer.configured) {
    return (
      <Container className="py-16">
        <h1 className="font-display text-4xl font-semibold text-cream">Your house</h1>
        <p className="mt-4 max-w-lg text-cream-dim">
          Accounts are not connected yet. Add the Supabase keys before saving a house.
        </p>
      </Container>
    );
  }
  if (!viewer.user) redirect("/login?next=/project");
  requireCurrentTerms(viewer, "/project");

  const params = await searchParams;
  const nextPath = safeNext(params.next);
  const { project } = await getProject(viewer.user.id);
  const editing = Boolean(project);

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-line bg-ink-soft/60 px-5 py-6 shadow-sm sm:px-7">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Your house</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
          {editing ? "Edit the house" : "Tell us about the house"}
        </h1>
        <p className="mt-4 text-base leading-7 text-cream-dim">
          {editing
            ? "Change any of this. The stages, checks and product options follow what you enter here."
            : "A short picture of the project. The stages and checks you see follow what you enter here. You can change it later."}
        </p>
        <div className="mt-8">
          <ProjectForm
            initial={project}
            states={US_STATES}
            stories={STORIES}
            foundations={FOUNDATIONS}
            climateZones={CLIMATE_ZONES}
            buildTypes={BUILD_TYPES}
            scopes={SCOPES}
            additionTypes={ADDITION_TYPES}
            budgets={BUDGETS}
            stages={publicStages.map((stage) => ({ slug: stage.slug, title: stage.title }))}
            nextPath={nextPath}
          />
        </div>
      </div>
    </Container>
  );
}
