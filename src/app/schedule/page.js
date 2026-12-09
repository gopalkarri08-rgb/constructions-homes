import Container from "@/components/Container";
import ScheduleManager from "@/components/member/ScheduleManager";
import Upsell from "@/components/member/Upsell";
import { Eyebrow } from "@/components/ui";
import { COST_SOURCES, STAGE_COST } from "@/content/costs";
import { publicStages } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getSchedule } from "@/lib/records";
import { getProject } from "@/lib/project";
import { projectStages } from "@/lib/build-profile";

export const metadata = pageMeta({
  title: "Schedule",
  description: "Plan each construction stage from a start date and see when the build is running late.",
  path: "/schedule",
});

/** Upper bound of "about 4–5" style week ranges. */
function weeksOf(text) {
  const numbers = String(text || "").match(/\d+/g);
  return numbers ? Number(numbers[numbers.length - 1]) : 2;
}

export default async function SchedulePage() {
  const { viewer, paid } = await requireMember("/schedule");
  const initial = paid ? await getSchedule(viewer.user.id) : {};
  const { project } = await getProject(viewer.user.id);
  const included = new Set(projectStages(project).filter((entry) => entry.included).map((entry) => entry.slug));
  const wholeHouse = !project || project.construction_type === "new_custom" || project.construction_type === "production";
  const stages = publicStages.filter((stage) => included.has(stage.slug)).map(({ id, slug, title }) => ({
    id,
    slug,
    title,
    weeks: weeksOf(STAGE_COST[slug]?.weeks),
    label: (() => {
      const text = String(STAGE_COST[slug]?.weeks || "about 2");
      return `${wholeHouse ? ":" : " for a whole new house:"} ${text} ${/(^|\D)1$/.test(text.trim()) ? "week" : "weeks"}`;
    })(),
  }));

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Schedule</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Put each stage on the calendar, then fill in the real dates as work starts and finishes. We flag stages that
        start late or run past their finish, and show where the move-in date is heading.
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="See delays while you can still act" text="Plan each stage from a start date and get flags when the build slips. Included in every paid plan." />
        ) : (
          <>
            <ScheduleManager wholeHouse={wholeHouse} stages={stages} initial={initial} today={new Date().toISOString().slice(0, 10)} />
            <p className="mt-6 text-xs text-cream-dim">
              Typical durations are for the construction phase only; permits, design and weather add time. Source:{" "}
              <a href={COST_SOURCES[1].url} target="_blank" rel="noreferrer" className="underline">{COST_SOURCES[1].label}</a>.
            </p>
          </>
        )}
      </div>
    </Container>
  );
}
