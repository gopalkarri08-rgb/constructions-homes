"use client";

import { askConfirm } from "@/lib/confirm-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

const STATUS = [
  { id: "proposed", label: "Proposed", tone: "bg-[#b45309]/10 text-[#b45309]" },
  { id: "approved", label: "Approved", tone: "bg-[#15803d]/10 text-[#15803d]" },
  { id: "rejected", label: "Rejected", tone: "bg-panel text-cream-dim" },
];
const field = "h-10 w-full rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold";

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value || 0));
}

async function save(body) {
  const response = await fetch("/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "change_order", ...body }),
  }).catch(() => null);
  if (!response) return "Check your connection and try again.";
  if (!response.ok) return (await response.json().catch(() => ({}))).error || "Could not save.";
  return null;
}

function Row({ row, stages }) {
  const router = useRouter();
  const [state, setState] = useState(row);
  async function commit(next) {
    setState(next);
    if (!(await save({ action: "update", ...next }))) router.refresh();
  }
  async function remove() {
    if (!(await askConfirm(`Delete "${state.title}"?`))) return;
    await save({ action: "delete", id: state.id });
    router.refresh();
  }
  const tone = STATUS.find((s) => s.id === state.status)?.tone;
  return (
    <li className="grid gap-3 p-4 sm:grid-cols-[1.6fr_1fr_1fr_auto] sm:items-center sm:p-5">
      <div className="min-w-0">
        <p className="font-semibold text-cream">{state.title}</p>
        <p className="mt-0.5 text-xs text-cream-dim">
          {stages.find((s) => s.slug === state.stage_slug)?.title || "No stage"}
          {state.requested_on ? ` · ${state.requested_on}` : ""}
          {state.note ? ` · ${state.note}` : ""}
        </p>
      </div>
      <p className={`font-display text-lg font-bold tabular-nums ${Number(state.amount_usd) < 0 ? "text-[#15803d]" : "text-cream"}`}>
        {Number(state.amount_usd) > 0 ? "+" : ""}{usd(state.amount_usd)}
      </p>
      <select value={state.status} onChange={(e) => commit({ ...state, status: e.target.value })} className={`${field} ${tone} font-semibold`} aria-label="Status">
        {STATUS.map((s) => (
          <option key={s.id} value={s.id}>{s.label}</option>
        ))}
      </select>
      <button type="button" onClick={remove} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-cream-dim hover:bg-panel hover:text-[#b91c1c]" aria-label={`Delete ${state.title}`}>
        <Trash2 className="h-4 w-4" aria-hidden />
      </button>
    </li>
  );
}

export default function ChangeOrdersManager({ rows, stages }) {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", amount_usd: "", stage_slug: "", requested_on: "", note: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function add(event) {
    event.preventDefault();
    setBusy(true);
    const message = await save({ action: "create", ...form, stage_slug: form.stage_slug || null, status: "proposed" });
    setBusy(false);
    setError(message || "");
    if (!message) {
      setForm({ title: "", amount_usd: "", stage_slug: "", requested_on: "", note: "" });
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="rounded-xl border border-line bg-ink-soft p-4 sm:p-5">
        <p className="font-semibold text-cream">Log a change order</p>
        <p className="mt-0.5 text-xs text-cream-dim">Use a minus amount for credits (work removed or a cheaper material).</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr_1.4fr]">
          <label className="text-xs text-cream-dim">
            What changed
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Upgrade to quartz countertops" required maxLength={160} className={`${field} mt-1`} />
          </label>
          <label className="text-xs text-cream-dim">
            Amount ($)
            <input
              value={form.amount_usd}
              onChange={(e) => setForm({ ...form, amount_usd: e.target.value })}
              placeholder="e.g. 2,400 or -500"
              inputMode="decimal"
              pattern="^-?[0-9,]+(\.[0-9]{1,2})?$"
              title="A number, like 2,400 or 2400.50. Use a minus sign for a credit."
              required
              className={`${field} mt-1`}
            />
          </label>
          <label className="text-xs text-cream-dim">
            Stage
            <select value={form.stage_slug} onChange={(e) => setForm({ ...form, stage_slug: e.target.value })} className={`${field} mt-1`}>
              <option value="">Optional</option>
              {stages.map((s) => (
                <option key={s.slug} value={s.slug}>{s.id}. {s.title}</option>
              ))}
            </select>
          </label>
          <label className="text-xs text-cream-dim">
            Date requested
            <input type="date" value={form.requested_on} onChange={(e) => setForm({ ...form, requested_on: e.target.value })} className={`${field} mt-1`} />
          </label>
          <label className="text-xs text-cream-dim">
            Note
            <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Who asked, why" maxLength={500} className={`${field} mt-1`} />
          </label>
          <button type="submit" disabled={busy} className="inline-flex h-10 items-center justify-center gap-1.5 self-end rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60">
            <Plus className="h-4 w-4" aria-hidden /> Add
          </button>
        </div>
        {error ? <p role="alert" className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
      </form>
      {rows.length ? (
        <ul className="divide-y divide-line rounded-xl border border-line bg-ink-soft">
          {rows.map((row) => (
            <Row key={row.id} row={row} stages={stages} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-cream-dim">No change orders yet. Log every one, even small ones. They add up.</p>
      )}
    </div>
  );
}
