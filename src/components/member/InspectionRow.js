"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const RESULTS = [
  { id: "not_scheduled", label: "Not scheduled", tone: "bg-panel text-cream-dim" },
  { id: "scheduled", label: "Scheduled", tone: "bg-[#1d4ed8]/10 text-[#1d4ed8]" },
  { id: "passed", label: "Passed", tone: "bg-[#15803d]/10 text-[#15803d]" },
  { id: "partial", label: "Passed with corrections", tone: "bg-[#b45309]/10 text-[#b45309]" },
  { id: "failed", label: "Failed", tone: "bg-[#b91c1c]/10 text-[#b91c1c]" },
];

const field = "h-10 w-full rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold";

export default function InspectionRow({ stage, initial }) {
  const router = useRouter();
  const [row, setRow] = useState({
    stage_slug: stage.slug,
    name: initial?.name || stage.inspection,
    scheduled_on: initial?.scheduled_on || "",
    result: initial?.result || "not_scheduled",
    note: initial?.note || "",
  });
  const [state, setState] = useState("");

  async function commit(next) {
    setRow(next);
    setState("Saving…");
    const response = await fetch("/api/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "inspection", ...next }),
    }).catch(() => null);
    setState(response?.ok ? "Saved" : "Could not save");
    if (response?.ok) router.refresh();
  }

  const tone = RESULTS.find((r) => r.id === row.result)?.tone;

  return (
    <li className="grid gap-3 p-4 sm:p-5 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:items-start">
      <div>
        <p className="text-xs font-semibold text-gold">Stage {stage.id} · {stage.title}</p>
        <p className="mt-0.5 font-semibold text-cream">{row.name}</p>
        <span className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>
          {RESULTS.find((r) => r.id === row.result)?.label}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        <label className="text-xs text-cream-dim">
          Date
          <input type="date" value={row.scheduled_on} onChange={(e) => commit({ ...row, scheduled_on: e.target.value })} className={`${field} mt-1`} />
        </label>
        <label className="text-xs text-cream-dim">
          Result
          <select value={row.result} onChange={(e) => commit({ ...row, result: e.target.value })} className={`${field} mt-1`}>
            {RESULTS.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="text-xs text-cream-dim">
        Notes (corrections, inspector&apos;s name)
        <textarea
          value={row.note}
          onChange={(e) => setRow({ ...row, note: e.target.value })}
          onBlur={() => commit(row)}
          rows={3}
          maxLength={500}
          className="mt-1 w-full rounded-lg border border-line bg-ink-soft px-3 py-2 text-sm text-cream outline-none focus:border-gold"
        />
        {state ? <span className="mt-1 block text-xs text-cream-dim">{state}</span> : null}
      </label>
    </li>
  );
}
