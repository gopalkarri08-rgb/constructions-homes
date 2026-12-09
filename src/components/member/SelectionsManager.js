"use client";

import { askConfirm } from "@/lib/confirm-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Plus, Trash2 } from "lucide-react";

const STATUS = [
  { id: "to_choose", label: "To choose" },
  { id: "chosen", label: "Chosen" },
  { id: "ordered", label: "Ordered" },
  { id: "installed", label: "Installed" },
];

const field = "h-10 w-full rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold";

function usd(value) {
  if (value === null || value === undefined || value === "") return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value));
}

async function save(body) {
  const response = await fetch("/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "selection", ...body }),
  }).catch(() => null);
  if (!response) return "Check your connection and try again.";
  if (!response.ok) return (await response.json().catch(() => ({}))).error || "Could not save.";
  return null;
}

function Row({ row, today, decideBy }) {
  const router = useRouter();
  const [state, setState] = useState(row);
  const [error, setError] = useState("");

  async function commit(next) {
    setState(next);
    const message = await save({ action: "update", ...next });
    setError(message || "");
    if (!message) router.refresh();
  }
  async function remove() {
    if (!(await askConfirm(`Delete "${state.item}"?`))) return;
    await save({ action: "delete", id: state.id });
    router.refresh();
  }

  const over = state.actual_usd !== null && state.actual_usd !== "" && state.allowance_usd !== null && state.allowance_usd !== ""
    ? Number(state.actual_usd) - Number(state.allowance_usd)
    : null;
  const deadline = state.due_on || decideBy;
  const late = state.status === "to_choose" && deadline && deadline < today;

  return (
    <li className="space-y-3 p-4 sm:p-5">
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-wide text-cream-dim">{state.category}</p>
          <p className="font-semibold text-cream">{state.item}</p>
        </div>
        <button type="button" onClick={remove} className="inline-flex h-8 w-8 items-center justify-center rounded-md text-cream-dim hover:bg-panel hover:text-[#b91c1c]" aria-label={`Delete ${state.item}`}>
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <label className="text-xs text-cream-dim">
          Allowance
          <input inputMode="decimal" defaultValue={state.allowance_usd ?? ""} onBlur={(e) => e.target.value !== String(state.allowance_usd ?? "") && commit({ ...state, allowance_usd: e.target.value })} className={`${field} mt-1`} placeholder="$" />
        </label>
        <label className="text-xs text-cream-dim">
          Actual cost
          <input inputMode="decimal" defaultValue={state.actual_usd ?? ""} onBlur={(e) => e.target.value !== String(state.actual_usd ?? "") && commit({ ...state, actual_usd: e.target.value })} className={`${field} mt-1`} placeholder="$" />
        </label>
        <label className="text-xs text-cream-dim">
          Status
          <select value={state.status} onChange={(e) => commit({ ...state, status: e.target.value })} className={`${field} mt-1`}>
            {STATUS.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </label>
        <label className="text-xs text-cream-dim">
          Decide by
          <input type="date" value={state.due_on ?? ""} onChange={(e) => commit({ ...state, due_on: e.target.value || null })} className={`${field} mt-1`} />
        </label>
      </div>
      {over !== null && over > 0 ? (
        <p className="text-sm text-[#b45309]">Over the allowance by {usd(over)}. You pay this on top of the contract price.</p>
      ) : over !== null && over < 0 ? (
        <p className="text-sm text-[#15803d]">Under the allowance by {usd(-over)}. Check the contract for whether you get a credit.</p>
      ) : null}
      {late ? (
        <p className="flex items-start gap-2 rounded-md bg-[#b91c1c]/10 px-3 py-2 text-sm text-cream">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" aria-hidden />
          The decide-by date has passed. Late choices are a common cause of delays and change-order fees.
        </p>
      ) : null}
      {error ? <p className="text-sm text-[#b91c1c]">{error}</p> : null}
    </li>
  );
}

export default function SelectionsManager({ rows, groups, template, stages, today }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState({ category: "", item: "", stage_slug: "", allowance_usd: "" });

  async function addTemplate() {
    setBusy(true);
    const message = await save({ action: "template", rows: template });
    setBusy(false);
    setError(message || "");
    if (!message) router.refresh();
  }
  async function add(event) {
    event.preventDefault();
    setBusy(true);
    const message = await save({ action: "create", ...draft });
    setBusy(false);
    setError(message || "");
    if (!message) {
      setDraft({ category: "", item: "", stage_slug: "", allowance_usd: "" });
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      {rows.length === 0 ? (
        <div className="rounded-xl border border-line bg-ink-soft p-5">
          <p className="font-semibold text-cream">Start with the usual list</p>
          <p className="mt-1 text-sm text-cream-dim">
            Adds {template.length} common selections, each due before the stage it affects. Then type the allowance
            from your contract next to each one and delete what does not apply.
          </p>
          <button type="button" onClick={addTemplate} disabled={busy} className="mt-3 inline-flex h-10 items-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-ink disabled:opacity-60">
            <Plus className="h-4 w-4" aria-hidden /> Add the common selections
          </button>
        </div>
      ) : null}

      {groups.map((group) => (
        <section key={group.key}>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-cream">{group.title}</h2>
            {group.decideBy ? <p className="text-sm text-cream-dim">Stage planned to start {group.decideByLabel}</p> : null}
          </div>
          <ul className="divide-y divide-line rounded-xl border border-line bg-ink-soft">
            {group.rows.map((row) => (
              <Row key={row.id} row={row} today={today} decideBy={group.decideBy} />
            ))}
          </ul>
        </section>
      ))}

      <form onSubmit={add} className="rounded-xl border border-line bg-ink-soft p-4 sm:p-5">
        <p className="font-semibold text-cream">Add a selection</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          <input value={draft.item} onChange={(e) => setDraft({ ...draft, item: e.target.value })} aria-label="What to choose" placeholder="What, e.g. Primary bath vanity" className={`${field} sm:col-span-2`} required />
          <input value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} aria-label="Category" placeholder="Category" className={field} />
          <input value={draft.allowance_usd} onChange={(e) => setDraft({ ...draft, allowance_usd: e.target.value })} inputMode="decimal" pattern="^[0-9,]+(\.[0-9]{1,2})?$" title="A number, like 3,500" aria-label="Allowance in dollars" placeholder="Allowance $" className={field} />
          <select value={draft.stage_slug} onChange={(e) => setDraft({ ...draft, stage_slug: e.target.value })} aria-label="Stage" className={`${field} sm:col-span-3`}>
            <option value="">Decide before which stage?</option>
            {stages.map((stage) => (
              <option key={stage.slug} value={stage.slug}>{stage.title}</option>
            ))}
          </select>
          <button type="submit" disabled={busy} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-ink disabled:opacity-60">
            <Plus className="h-4 w-4" aria-hidden /> Add
          </button>
        </div>
        {error ? <p className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
      </form>
    </div>
  );
}
