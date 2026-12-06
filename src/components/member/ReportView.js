import { PhotoCard } from "@/components/member/ItemPhotos";
import { card } from "@/components/ui";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";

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

/** The handover report body. Used by the member's report and by shared links. */
export default function ReportView({ data }) {
  const { stages, inspections, draws, changes, photos } = data;
  const inspectionBy = new Map(inspections.map((row) => [row.stage_slug, row]));
  const done = stages.reduce((sum, s) => sum + s.done, 0);
  const total = stages.reduce((sum, s) => sum + s.total, 0);
  const openTotal = stages.reduce((sum, s) => sum + s.open.length, 0);
  const paidTotal = draws.filter((d) => d.status === "paid").reduce((sum, d) => sum + Number(d.amount_usd || 0), 0);
  const changeTotal = changes.filter((c) => c.status === "approved").reduce((sum, c) => sum + Number(c.amount_usd || 0), 0);
  const stageTitle = (slug) => stages.find((s) => s.slug === slug)?.title || "—";

  return (
    <>
      <section className="mt-8 grid gap-4 sm:grid-cols-5">
        {[
          ["Checks done", `${done} of ${total}`],
          ["Open items", String(openTotal)],
          ["Photos", String(photos.length)],
          ["Paid to builder", usd(paidTotal)],
          ["Approved changes", usd(changeTotal)],
        ].map(([label, value]) => (
          <div key={label} className={`${card} p-4`}>
            <p className="text-xs text-cream-dim">{label}</p>
            <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-cream">{value}</p>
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

      {[
        {
          title: "Payments",
          rows: draws,
          empty: "No payments recorded.",
          head: ["Payment", "Stage", "Amount", "Status"],
          cells: (d) => [d.label, stageTitle(d.stage_slug), usd(d.amount_usd), d.status === "paid" ? `Paid ${day(d.paid_on)}` : d.status === "on_hold" ? "On hold" : "Not paid yet"],
        },
        {
          title: "Change orders",
          rows: changes,
          empty: "No change orders recorded.",
          head: ["Change", "Stage", "Amount", "Status"],
          cells: (c) => [c.title, stageTitle(c.stage_slug), usd(c.amount_usd), c.status.charAt(0).toUpperCase() + c.status.slice(1)],
        },
      ].map((table) => (
        <section key={table.title} className="mt-10 break-inside-avoid">
          <h2 className="font-display text-2xl font-bold text-cream">{table.title}</h2>
          {table.rows.length ? (
            <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-ink-soft">
              <table className="w-full text-left text-sm">
                <thead className="bg-panel/60 text-cream-dim">
                  <tr>{table.head.map((h) => <th key={h} className="p-3 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {table.rows.map((row) => (
                    <tr key={row.id}>
                      {table.cells(row).map((cell, i) => (
                        <td key={i} className={`p-3 ${i === 0 ? "text-cream" : "text-cream-dim"} ${i === 2 ? "tabular-nums" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-2 text-sm text-cream-dim">{table.empty}</p>
          )}
        </section>
      ))}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-cream">Photos and reviews</h2>
        {photos.length ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {photos.map((photo) => (
              <div key={photo.id} className="break-inside-avoid">
                <p className="mb-1.5 text-xs font-semibold text-cream">{photo.label}</p>
                <PhotoCard photo={photo} />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-cream-dim">No photos recorded.</p>
        )}
      </section>

      <p className="mt-10 text-xs leading-5 text-cream-dim">
        This report records what the homeowner checked and photographed. It is not an inspection report and does
        not certify code compliance. {EDUCATIONAL_DISCLAIMER}
      </p>
    </>
  );
}
