"use client";

import { askConfirm } from "@/lib/confirm-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Plus, Trash2 } from "lucide-react";

const STATUS = [
  { id: "planned", label: "Not paid yet" },
  { id: "on_hold", label: "On hold" },
  { id: "paid", label: "Paid" },
];

const WAIVERS = [
  { id: "none", label: "No waiver yet" },
  { id: "conditional", label: "Conditional waiver received" },
  { id: "unconditional", label: "Unconditional waiver received" },
  { id: "not_needed", label: "Not needed (deposit, no work yet)" },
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
    body: JSON.stringify(body),
  }).catch(() => null);
  if (!response) return "Check your connection and try again.";
  if (!response.ok) return (await response.json().catch(() => ({}))).error || "Could not save.";
  return null;
}

function DrawRow({ draw, stages, progress }) {
  const router = useRouter();
  const [state, setState] = useState(draw);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const stageProgress = state.stage_slug ? progress[state.stage_slug] : null;
  const warn = state.status !== "paid" && stageProgress && stageProgress.done < stageProgress.total;

  async function commit(next) {
    setState(next);
    setSaving(true);
    const message = await save({ kind: "draw", action: "update", ...next });
    setSaving(false);
    setError(message || "");
    if (!message) router.refresh();
  }

  async function remove() {
    if (!(await askConfirm(`Delete "${state.label}"?`))) return;
    await save({ kind: "draw", action: "delete", id: state.id });
    router.refresh();
  }

  return (
    <li className="space-y-3 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <p className="min-w-0 flex-1 font-semibold text-cream">{state.label}</p>
        <p className="font-display text-lg font-bold tabular-nums text-cream">{usd(state.amount_usd)}</p>
        <button type="button" onClick={remove} className="inline-flex h-8 w-8 items-center justify-center rounded-md text-cream-dim hover:bg-panel hover:text-[#b91c1c]" aria-label={`Delete ${state.label}`}>
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="text-xs text-cream-dim">
          Stage
          <select value={state.stage_slug ?? ""} onChange={(e) => commit({ ...state, stage_slug: e.target.value || null })} className={`${field} mt-1`}>
            <option value="">Not linked</option>
            {stages.map((stage) => (
              <option key={stage.slug} value={stage.slug}>{stage.id}. {stage.title}</option>
            ))}
          </select>
        </label>
        <label className="text-xs text-cream-dim">
          Status
          <select value={state.status} onChange={(e) => commit({ ...state, status: e.target.value, paid_on: e.target.value === "paid" && !state.paid_on ? new Date().toLocaleDateString("en-CA") : state.paid_on })} className={`${field} mt-1`}>
            {STATUS.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </label>
        {state.status === "paid" ? (
          <label className="text-xs text-cream-dim">
            Paid on
            <input type="date" value={state.paid_on ?? ""} onChange={(e) => commit({ ...state, paid_on: e.target.value || null })} className={`${field} mt-1`} />
          </label>
        ) : (
          <label className="text-xs text-cream-dim">
            Due on <span className="text-cream-dim/80">(we remind you about the waiver)</span>
            <input type="date" value={state.due_on ?? ""} onChange={(e) => commit({ ...state, due_on: e.target.value || null })} className={`${field} mt-1`} />
          </label>
        )}
      </div>
      <div className="grid gap-2 sm:grid-cols-[1fr_2fr]">
        <label className="text-xs text-cream-dim">
          Lien waiver
          <select value={state.waiver_status ?? "none"} onChange={(e) => commit({ ...state, waiver_status: e.target.value })} className={`${field} mt-1`}>
            {WAIVERS.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </label>
        <label className="text-xs text-cream-dim">
          Waivers from (builder, subs, suppliers)
          <input
            defaultValue={state.waiver_note ?? ""}
            onBlur={(e) => e.target.value !== (state.waiver_note ?? "") && commit({ ...state, waiver_note: e.target.value })}
            placeholder="e.g. builder, framer, lumber yard"
            maxLength={300}
            className={`${field} mt-1`}
          />
        </label>
      </div>
      {state.status === "paid" && (state.waiver_status ?? "none") === "none" ? (
        <p className="flex items-start gap-2 rounded-md bg-[#b91c1c]/10 px-3 py-2 text-sm text-cream">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" aria-hidden />
          Paid with no lien waiver. If the builder does not pay a sub or supplier, they can file a lien on your house. Ask
          for an unconditional waiver for this payment from the builder and every major sub and supplier.
        </p>
      ) : state.status !== "paid" && (state.waiver_status ?? "none") === "none" && Number(state.amount_usd) > 0 ? (
        <p className="text-xs text-cream-dim">
          Before paying, get a conditional lien waiver for this amount; after the payment clears, get the unconditional one.
        </p>
      ) : null}
      {warn ? (
        <p className="flex items-start gap-2 rounded-md bg-[#b45309]/10 px-3 py-2 text-sm text-cream">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden />
          {stageProgress.total - stageProgress.done} checks in {stageProgress.title} are not done yet. Walk the site and
          look at the red flags before you release this payment.
        </p>
      ) : state.status === "paid" ? (
        <p className="flex items-center gap-2 text-xs text-[#15803d]">
          <CheckCircle2 className="h-4 w-4" aria-hidden /> Paid.
        </p>
      ) : null}
      {error ? <p className="text-sm text-[#b91c1c]">{error}</p> : null}
      {saving ? <p className="text-xs text-cream-dim">Saving…</p> : null}
    </li>
  );
}

export default function DrawsManager({ draws, stages, progress }) {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function add(event) {
    event.preventDefault();
    setBusy(true);
    const message = await save({ kind: "draw", action: "create", label, amount_usd: amount, stage_slug: stage || null, status: "planned" });
    setBusy(false);
    setError(message || "");
    if (!message) {
      setLabel("");
      setAmount("");
      setStage("");
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="rounded-xl border border-line bg-ink-soft p-4 sm:p-5">
        <p className="font-semibold text-cream">Add a payment from your contract</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-[2fr_1fr_1.5fr_auto]">
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Framing draw" required maxLength={120} aria-label="Payment name" className={field} />
          <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount $" inputMode="decimal" pattern="^[0-9,]+(\.[0-9]{1,2})?$" title="A number, like 42,000 or 42000.50" aria-label="Amount in dollars" className={field} />
          <select value={stage} onChange={(e) => setStage(e.target.value)} className={field} aria-label="Stage">
            <option value="">Link to a stage</option>
            {stages.map((entry) => (
              <option key={entry.slug} value={entry.slug}>{entry.id}. {entry.title}</option>
            ))}
          </select>
          <button type="submit" disabled={busy} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60">
            <Plus className="h-4 w-4" aria-hidden /> Add
          </button>
        </div>
        {error ? <p className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
      </form>
      {draws.length ? (
        <ul className="divide-y divide-line rounded-xl border border-line bg-ink-soft">
          {draws.map((draw) => (
            <DrawRow key={draw.id} draw={draw} stages={stages} progress={progress} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-cream-dim">No payments yet. Add each draw from your contract&apos;s payment schedule.</p>
      )}
    </div>
  );
}
