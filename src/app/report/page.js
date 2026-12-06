import Container from "@/components/Container";
import { PhotoCard } from "@/components/member/ItemPhotos";
import Upsell from "@/components/member/Upsell";
import PrintButton from "@/components/PrintButton";
import { btnPrimary, card, Eyebrow } from "@/components/ui";
import { getItem } from "@/content";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { requireMember, stageProgress } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getProject } from "@/lib/project";
import { projectLine } from "@/lib/project-options";
import { getDraws, getInspections, getPhotos } from "@/lib/records";

export const metadata = pageMeta({
  title: "Handover report",
  description: "One report of your build: checks, open items, inspections, payments and photos.",
  path: "/report",
});

const RESULT_LABEL = {
  not_scheduled: "Not recorded",
  scheduled: "Scheduled",
  passed: "Passed",
  partial: "Passed with corrections",
  failed: "Failed",
};

function usd(value) {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value));
}
function day(value) {
  return value ? new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
}

export default async function ReportPage() {
  const { viewer, paid } = await requireMember("/report");
  if (!paid) {
    return (
      <Container className="py-12">
        <Upsell title="Your build, in one report" text="Every check, open item, inspection, payment and photo in one document to keep or hand over. Included in every paid plan." />
      </Container>
    );
  }

  const [stages, inspections, draws, photos, projectResult] = await Promise.all([
    stageProgress(viewer),
    getInspections(viewer.user.id),
    getDraws(viewer.user.id),
    getPhotos(viewer.user.id),
    getProject(viewer.user.id),
  ]);
  const project = projectResult.project;
  const inspectionBy = new Map(inspections.map((row) => [row.stage_slug, row]));
  const done = stages.reduce((sum, s) => sum + s.done, 0);
  const total = stages.reduce((sum, s) => sum + s.total, 0);
  const openTotal = stages.reduce((sum, s) => sum + s.open.length, 0);
  const paidTotal = draws.filter((d) => d.status === "paid").reduce((sum, d) => sum + Number(d.amount_usd || 0), 0);

  return (
    <Container className="py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Records</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Handover report</h1>
          <p className="mt-2 text-cream-dim">
            {project ? `${project.name} · ${projectLine(project)}` : "Your build"} · Prepared {day(new Date().toISOString())}
          </p>
        </div>
        <PrintButton className={btnPrimary} label="Download report (PDF)" />
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-4">
        {[
          ["Checks done", `${done} of ${total}`],
          ["Open items", String(openTotal)],
          ["Photos", String(photos.length)],
          ["Paid to builder", usd(paidTotal)],
        ].map(([label, value]) => (
          <div key={label} className={`${card} p-4`}>
            <p className="text-xs text-cream-dim">{label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-cream">{value}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-cream">Stages and open items</h2>
        <div className="mt-4 space-y-3">
          {stages.map((stage) => {
            const insp = inspectionBy.get(stage.slug);
            return (
              <div key={stage.slug} className={`${card} break-inside-avoid p-5`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-cream">
                    <span className="text-gold">Stage {stage.id}</span> · {stage.title}
                  </p>
                  <p className="text-sm tabular-nums text-cream-dim">
                    {stage.done}/{stage.total} checks · Inspection: {RESULT_LABEL[insp?.result || "not_scheduled"]}
                    {insp?.scheduled_on ? ` (${day(insp.scheduled_on)})` : ""}
                  </p>
                </div>
                {stage.open.length ? (
                  <ul className="mt-3 grid gap-1 text-sm text-cream sm:grid-cols-2">
                    {stage.open.map((item) => (
                      <li key={`${item.step}-${item.title}`}>☐ {item.title} <span className="text-cream-dim">· {item.step}</span></li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-[#15803d]">All checks done.</p>
                )}
                {insp?.note ? <p className="mt-2 text-sm text-cream-dim">Inspection note: {insp.note}</p> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10 break-inside-avoid">
        <h2 className="font-display text-2xl font-bold text-cream">Payments</h2>
        {draws.length ? (
          <table className="mt-4 w-full overflow-hidden rounded-xl border border-line bg-ink-soft text-left text-sm">
            <thead className="bg-panel/60 text-cream-dim">
              <tr>
                <th className="p-3 font-medium">Payment</th>
                <th className="p-3 font-medium">Stage</th>
                <th className="p-3 font-medium">Amount</th>
                <th className="p-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {draws.map((draw) => (
                <tr key={draw.id}>
                  <td className="p-3 text-cream">{draw.label}</td>
                  <td className="p-3 text-cream-dim">{stages.find((s) => s.slug === draw.stage_slug)?.title || "—"}</td>
                  <td className="p-3 tabular-nums text-cream">{usd(draw.amount_usd)}</td>
                  <td className="p-3 text-cream-dim">
                    {draw.status === "paid" ? `Paid ${day(draw.paid_on)}` : draw.status === "on_hold" ? "On hold" : "Not paid yet"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="mt-2 text-sm text-cream-dim">No payments recorded.</p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-cream">Photos and reviews</h2>
        {photos.length ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {photos.map((photo) => (
              <div key={photo.id} className="break-inside-avoid">
                <p className="mb-1.5 text-xs font-semibold text-cream">
                  {stages.find((s) => s.slug === photo.stage_slug)?.title}
                  {photo.item_slug ? ` · ${getItem(photo.stage_slug, photo.sub_stage_slug, photo.item_slug)?.item.title ?? ""}` : ""}
                </p>
                <PhotoCard photo={photo} />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-cream-dim">No photos recorded.</p>
        )}
      </section>

      <p className="mt-10 text-xs leading-5 text-cream-dim">
        This report records what the homeowner checked and photographed. It is not an inspection report
        and does not certify code compliance. {EDUCATIONAL_DISCLAIMER}
      </p>
    </Container>
  );
}
