import Container from "@/components/Container";
import SelectionsManager from "@/components/member/SelectionsManager";
import Upsell from "@/components/member/Upsell";
import { Eyebrow } from "@/components/ui";
import { selectionTemplateFor } from "@/content/selections";
import { publicStages } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getSchedule, getSelections, selectionTotals } from "@/lib/records";
import { getProject } from "@/lib/project";
import { projectStages } from "@/lib/build-profile";

export const metadata = pageMeta({
  title: "Selections and allowances",
  description: "Track every finish you have to choose, when it is due, and what it costs against the allowance in your contract.",
  path: "/selections",
});

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function niceDate(iso) {
  if (!iso) return null;
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function SelectionsPage() {
  const { viewer, paid } = await requireMember("/selections");
  const [rows, schedule] = paid ? await Promise.all([getSelections(viewer.user.id), getSchedule(viewer.user.id)]) : [[], {}];
  const totals = selectionTotals(rows);
  const { project } = await getProject(viewer.user.id);
  const included = new Set(projectStages(project).filter((entry) => entry.included).map((entry) => entry.slug));
  const today = new Date().toISOString().slice(0, 10);

  const groups = [];
  for (const stage of publicStages) {
    const inStage = rows.filter((row) => row.stage_slug === stage.slug);
    if (!inStage.length) continue;
    const start = schedule[stage.slug]?.planned_start || null;
    groups.push({ key: stage.slug, title: `Decide before ${stage.title}`, decideBy: start, decideByLabel: niceDate(start), rows: inStage });
  }
  const loose = rows.filter((row) => !row.stage_slug);
  if (loose.length) groups.push({ key: "none", title: "No stage set", decideBy: null, rows: loose });

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Selections and allowances</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        An allowance is the amount your contract sets aside for something you choose later, like tile or light
        fixtures. Anything you pick above it is paid by you. Track each choice, decide it before the stage it affects,
        and see the running overage.
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="Know your overage before the final bill" text="Track every finish against its allowance, with decide-by dates tied to your schedule. Included in every paid plan." />
        ) : (
          <>
            {rows.length ? (
              <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-line bg-ink-soft p-4">
                  <p className="text-sm text-cream-dim">Allowances in contract</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-cream">{usd(totals.allowance)}</p>
                </div>
                <div className="rounded-xl border border-line bg-ink-soft p-4">
                  <p className="text-sm text-cream-dim">Over (+) or under (−) so far</p>
                  <p className={`mt-1 font-display text-2xl font-bold tabular-nums ${totals.over > 0 ? "text-[#b45309]" : "text-cream"}`}>
                    {totals.over > 0 ? "+" : totals.over < 0 ? "−" : ""}{usd(Math.abs(totals.over))}
                  </p>
                  <p className="mt-1 text-xs text-cream-dim">Counts only items with an actual cost.</p>
                </div>
                <div className="rounded-xl border border-line bg-ink-soft p-4">
                  <p className="text-sm text-cream-dim">Still to choose</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-cream">{totals.open}</p>
                </div>
              </div>
            ) : null}
            <SelectionsManager
              rows={rows}
              groups={groups}
              template={selectionTemplateFor(project).filter((row) => included.has(row.stage_slug)).map(({ category, item, stage_slug }) => ({ category, item, stage_slug }))}
              stages={publicStages.map(({ slug, title }) => ({ slug, title }))}
              today={today}
            />
            <p className="mt-6 text-sm text-cream-dim">
              Add planned dates on the <a href="/schedule" className="font-semibold text-gold">schedule</a> and each
              group shows when its stage starts. Price ranges for many items are on each stage&apos;s product options.
            </p>
          </>
        )}
      </div>
    </Container>
  );
}
