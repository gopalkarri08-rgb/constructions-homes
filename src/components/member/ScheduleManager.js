"use client";

import { askConfirm } from "@/lib/confirm-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CalendarDays, CheckCircle2 } from "lucide-react";

const field = "h-10 w-full rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold";
const DAY = 86_400_000;

function addDays(iso, days) {
  return new Date(Date.parse(`${iso}T12:00:00Z`) + days * DAY).toISOString().slice(0, 10);
}
function diffDays(a, b) {
  return Math.round((Date.parse(`${a}T12:00:00Z`) - Date.parse(`${b}T12:00:00Z`)) / DAY);
}
function nice(iso) {
  return iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "—";
}

async function save(rows) {
  const response = await fetch("/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "schedule", rows }),
  }).catch(() => null);
  if (!response) return "Check your connection and try again.";
  if (!response.ok) return (await response.json().catch(() => ({}))).error || "Could not save.";
  return null;
}

/** Status of one stage against its plan, as of today. */
export function stageStatus(row, today) {
  if (!row?.planned_start) return null;
  if (row.actual_end) {
    const late = row.planned_end ? diffDays(row.actual_end, row.planned_end) : 0;
    return late > 0 ? { tone: "warn", text: `Finished ${late} days late` } : { tone: "good", text: "Finished on time" };
  }
  if (row.actual_start) {
    if (row.planned_end && today > row.planned_end) return { tone: "bad", text: `${diffDays(today, row.planned_end)} days past the planned finish` };
    return { tone: "info", text: "In progress" };
  }
  if (today > row.planned_start) return { tone: "bad", text: `Start is ${diffDays(today, row.planned_start)} days late` };
  return null;
}

export default function ScheduleManager({ stages, initial, today, wholeHouse = true }) {
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const [start, setStart] = useState(initial[stages[0]?.slug]?.planned_start || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function fill() {
    if (!start) return setError("Pick the start date first.");
    if (Object.values(rows).some((r) => r.planned_start) && !(await askConfirm("Replace the planned dates for every stage?", { confirmLabel: "Replace dates", danger: false }))) return;
    let cursor = start;
    const next = {};
    for (const stage of stages) {
      const end = addDays(cursor, stage.weeks * 7 - 1);
      next[stage.slug] = { ...(rows[stage.slug] || {}), stage_slug: stage.slug, planned_start: cursor, planned_end: end };
      cursor = addDays(end, 1);
    }
    setBusy(true);
    const message = await save(Object.values(next));
    setBusy(false);
    setError(message || "");
    if (!message) {
      setRows(next);
      router.refresh();
    }
  }

  async function update(slug, key, value) {
    const row = { ...(rows[slug] || { stage_slug: slug }), stage_slug: slug, [key]: value || null };
    setRows({ ...rows, [slug]: row });
    const message = await save([row]);
    setError(message || "");
    if (!message) router.refresh();
  }

  const last = stages[stages.length - 1];
  const plannedFinish = rows[last.slug]?.planned_end;
  let slip = 0;
  for (const stage of stages) {
    const r = rows[stage.slug];
    if (!r?.planned_start) continue;
    if (r.actual_end && r.planned_end) slip = diffDays(r.actual_end, r.planned_end);
    else if (r.actual_start && r.planned_end && today > r.planned_end) slip = diffDays(today, r.planned_end);
    else if (!r.actual_start && today > r.planned_start) slip = Math.max(slip, diffDays(today, r.planned_start));
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-line bg-ink-soft p-4 sm:p-5">
        <p className="font-semibold text-cream">Plan from a start date</p>
        <p className="mt-1 text-sm text-cream-dim">
          {wholeHouse
            ? `Fills each stage with typical durations (${stages.reduce((n, s) => n + s.weeks, 0)} weeks for the stages in your project). Replace them with the dates in your builder's schedule if you have one.`
            : `Fills each stage with whole-new-house durations (${stages.reduce((n, s) => n + s.weeks, 0)} weeks in all). A remodel or addition is usually much shorter, so use your builder's schedule if you have one, or adjust the dates after filling.`}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={`${field} w-auto`} aria-label="Construction start date" />
          <button type="button" onClick={fill} disabled={busy} className="inline-flex h-10 items-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-ink disabled:opacity-60">
            <CalendarDays className="h-4 w-4" aria-hidden /> Fill planned dates
          </button>
        </div>
        {error ? <p className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
      </div>

      {plannedFinish ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-ink-soft p-4">
            <p className="text-sm text-cream-dim">Planned finish</p>
            <p className="mt-1 font-display text-2xl font-bold text-cream">{nice(plannedFinish)}</p>
          </div>
          <div className="rounded-xl border border-line bg-ink-soft p-4">
            <p className="text-sm text-cream-dim">At the current pace</p>
            <p className={`mt-1 font-display text-2xl font-bold ${slip > 0 ? "text-[#b45309]" : "text-cream"}`}>{nice(addDays(plannedFinish, Math.max(slip, 0)))}</p>
            <p className="mt-1 text-xs text-cream-dim">{slip > 0 ? `${slip} days behind. Ask the builder for an updated schedule in writing.` : "On schedule so far."}</p>
          </div>
        </div>
      ) : null}

      <ol className="divide-y divide-line rounded-xl border border-line bg-ink-soft">
        {stages.map((stage) => {
          const r = rows[stage.slug] || {};
          const status = stageStatus(r, today);
          return (
            <li key={stage.slug} className="space-y-3 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-cream">{stage.id}. {stage.title}</p>
                <p className="text-xs text-cream-dim">Typical{stage.label}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  ["planned_start", "Planned start"],
                  ["planned_end", "Planned finish"],
                  ["actual_start", "Actual start"],
                  ["actual_end", "Actual finish"],
                ].map(([key, label]) => (
                  <label key={key} className="text-xs text-cream-dim">
                    {label}
                    <input type="date" value={r[key] ?? ""} onChange={(e) => update(stage.slug, key, e.target.value)} className={`${field} mt-1`} />
                  </label>
                ))}
              </div>
              {status ? (
                <p className={`flex items-center gap-2 text-sm ${status.tone === "bad" ? "text-[#b91c1c]" : status.tone === "warn" ? "text-[#b45309]" : status.tone === "good" ? "text-[#15803d]" : "text-cream-dim"}`}>
                  {status.tone === "good" ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : status.tone === "info" ? null : <AlertTriangle className="h-4 w-4" aria-hidden />}
                  {status.text}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
