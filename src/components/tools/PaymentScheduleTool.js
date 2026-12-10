"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { track } from "@/components/Tracker";

const field = "h-10 w-full rounded-lg border border-line bg-panel px-3 text-sm text-cream";

function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n || 0);
}

function parseNumber(text) {
  const n = Number(String(text).replace(/[$,%\s]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

/**
 * stages: [{ slug, title, share }] in build order. fees: share earned at signing (permits, design).
 * other: share spread across the build.
 */
export default function PaymentScheduleTool({ stages, fees, other }) {
  const [total, setTotal] = useState("500,000");
  const [unit, setUnit] = useState("percent");
  const typical = [
    { label: "Deposit at signing", value: "10", when: "signing" },
    { label: "Foundation complete", value: "10", when: "site-preparation-foundation" },
    { label: "Framing and roof", value: "20", when: "dry-in" },
    { label: "Rough-ins inspected", value: "20", when: "mep-rough-in" },
    { label: "Drywall complete", value: "15", when: "drywall" },
    { label: "Interior finishes", value: "15", when: "interior-finishes" },
    { label: "Final, after punch list", value: "10", when: "exterior-handover" },
  ];
  const [rows, setRows] = useState(typical);
  const tracked = useRef(false);

  const stageIndex = useMemo(() => Object.fromEntries(stages.map((s, i) => [s.slug, i])), [stages]);
  const stageTotal = stages.reduce((sum, s) => sum + s.share, 0);

  // Share of the work earned once a milestone is reached (0-100).
  function earnedAt(when) {
    if (when === "signing") return fees;
    const i = stageIndex[when];
    if (i === undefined) return fees;
    const done = stages.slice(0, i + 1).reduce((sum, s) => sum + s.share, 0);
    if (i === stages.length - 1) return 100;
    return fees + done + other * (done / stageTotal);
  }

  const contract = parseNumber(total);
  const analysis = useMemo(() => {
    const order = (when) => (when === "signing" ? -1 : stageIndex[when] ?? 99);
    const items = rows
      .map((row, i) => {
        const raw = parseNumber(row.value);
        const pct = unit === "percent" ? raw : contract ? (raw / contract) * 100 : 0;
        return { ...row, i, pct, amount: unit === "percent" ? (raw / 100) * contract : raw };
      })
      .sort((a, b) => order(a.when) - order(b.when));
    let paid = 0;
    const steps = items.map((item) => {
      paid += item.pct;
      const earned = earnedAt(item.when);
      return { ...item, paid, earned, ahead: paid - earned };
    });
    const sum = paid;
    const flags = [];
    const deposit = steps.filter((s) => s.when === "signing").reduce((a, s) => a + s.pct, 0);
    if (deposit > 10) {
      flags.push({
        bad: true,
        text: `${deposit.toFixed(0)}% is due before any work. A deposit of about 10% or less is common, and some states cap it: California limits home-improvement deposits to $1,000 or 10%, whichever is less.`,
      });
    }
    const worst = steps.reduce((m, s) => (s.ahead > (m?.ahead ?? -Infinity) ? s : m), null);
    if (worst && worst.ahead > 10) {
      flags.push({
        bad: true,
        text: `At "${worst.label}" you would have paid ${worst.paid.toFixed(0)}% for about ${worst.earned.toFixed(0)}% of the work. That is ${worst.ahead.toFixed(0)} points ahead. If the builder stops there, that money is at risk.`,
      });
    }
    const last = steps[steps.length - 1];
    if (last && last.when === "exterior-handover" && last.pct < 5) {
      flags.push({ bad: true, text: `Only ${last.pct.toFixed(0)}% is left for the end. Holding back 5 to 10% until the punch list is done gives you leverage to get the last items finished.` });
    }
    if (last && last.when !== "exterior-handover") {
      flags.push({ bad: true, text: "Nothing is held until handover. Keep the last payment for after the final inspection and punch list." });
    }
    if (Math.abs(sum - 100) > 0.5) {
      flags.push({ bad: true, text: `The payments add up to ${sum.toFixed(1)}% of the contract, not 100%. Check the numbers against the contract.` });
    }
    if (!flags.length) flags.push({ bad: false, text: "No payment runs ahead of the work by more than 10 points, and something is held for the end. Tie each payment to inspected work in the contract." });
    return { steps, flags, sum };
  }, [rows, unit, contract]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (tracked.current) return;
    const changed = JSON.stringify(rows) !== JSON.stringify(typical);
    if (changed) {
      tracked.current = true;
      track("tool_used", { tool: "payment-schedule" });
    }
  }, [rows]); // eslint-disable-line react-hooks/exhaustive-deps

  function update(i, key, value) {
    setRows((list) => list.map((row, j) => (j === i ? { ...row, [key]: value } : row)));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium text-cream">
            Contract price
            <input className={`${field} mt-1`} inputMode="decimal" value={total} onChange={(e) => setTotal(e.target.value)} />
          </label>
          <fieldset className="text-sm font-medium text-cream">
            <legend>Payments are in</legend>
            <div className="mt-1 flex gap-2">
              {[["percent", "% of contract"], ["dollars", "Dollars"]].map(([id, label]) => (
                <label key={id} className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg border border-line text-sm has-[:checked]:border-gold has-[:checked]:text-gold">
                  <input type="radio" name="unit" value={id} checked={unit === id} onChange={() => setUnit(id)} className="sr-only" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <p className="mt-6 text-sm font-semibold text-cream">Each payment in your contract</p>
        <div className="mt-2 space-y-2">
          {rows.map((row, i) => (
            <div key={i} className="grid grid-cols-[1fr_5.5rem_2.5rem] gap-2 rounded-lg border border-line p-2 sm:grid-cols-[1.2fr_1.2fr_6rem_2.5rem]">
              <input aria-label={`Payment ${i + 1} name`} className={`${field} col-span-3 sm:col-span-1`} value={row.label} onChange={(e) => update(i, "label", e.target.value)} />
              <select aria-label={`Payment ${i + 1} is paid when`} className={field} value={row.when} onChange={(e) => update(i, "when", e.target.value)}>
                <option value="signing">At signing</option>
                {stages.map((s) => (
                  <option key={s.slug} value={s.slug}>After {s.title}</option>
                ))}
              </select>
              <input
                aria-label={`Payment ${i + 1} ${unit === "percent" ? "percent" : "dollars"}`}
                className={field}
                inputMode="decimal"
                value={row.value}
                onChange={(e) => update(i, "value", e.target.value)}
                placeholder={unit === "percent" ? "%" : "$"}
              />
              <button
                type="button"
                aria-label={`Remove payment ${i + 1}`}
                onClick={() => setRows((list) => list.filter((_, j) => j !== i))}
                className="inline-flex h-10 items-center justify-center rounded-lg text-cream-dim hover:text-cream"
              >
                <Trash2 className="h-4 w-4" aria-hidden />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setRows((list) => [...list, { label: "Another payment", value: "", when: stages[0].slug }])} className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm font-semibold text-cream">
            <Plus className="h-4 w-4" aria-hidden /> Add a payment
          </button>
          <button type="button" onClick={() => setRows(typical)} className="h-10 rounded-lg px-3 text-sm text-cream-dim hover:text-cream">
            Reset to a typical schedule
          </button>
          <button
            type="button"
            onClick={() =>
              setRows([
                { label: "Deposit", value: "30", when: "signing" },
                { label: "Foundation poured", value: "25", when: "site-preparation-foundation" },
                { label: "Framing", value: "25", when: "framing" },
                { label: "Drywall", value: "15", when: "drywall" },
                { label: "Completion", value: "5", when: "exterior-handover" },
              ])
            }
            className="h-10 rounded-lg px-3 text-sm text-cream-dim hover:text-cream"
          >
            Try a front-loaded example
          </button>
        </div>
      </div>

      <div aria-live="polite">
        <div className="space-y-3">
          {analysis.flags.map((flag) => (
            <p key={flag.text} className={`flex gap-3 rounded-lg border px-4 py-3 text-sm leading-6 ${flag.bad ? "border-[#b45309]/30 bg-[#b45309]/5 text-cream" : "border-[#15803d]/30 bg-[#15803d]/5 text-cream"}`}>
              {flag.bad ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />}
              {flag.text}
            </p>
          ))}
        </div>
        <p className="mt-6 text-sm font-semibold text-cream">Paid so far vs work done</p>
        <div className="mt-3 space-y-3">
          {analysis.steps.map((s) => (
            <div key={s.i}>
              <div className="flex justify-between text-xs text-cream-dim">
                <span className="truncate pr-2 text-cream">{s.label}</span>
                <span className="shrink-0 tabular-nums">{money(s.amount)} · paid {s.paid.toFixed(0)}% / work {s.earned.toFixed(0)}%</span>
              </div>
              <div className="relative mt-1 h-3 rounded bg-panel">
                <div className="absolute inset-y-0 left-0 rounded bg-[#15803d]/50" style={{ width: `${Math.min(100, s.earned)}%` }} />
                <div className={`absolute inset-y-0 left-0 rounded border-r-2 ${s.ahead > 10 ? "border-[#b91c1c]" : "border-cream"}`} style={{ width: `${Math.min(100, s.paid)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-cream-dim">
          Green: share of the work done at that point, from the NAHB Cost of Constructing a Home 2024 stage split (permits and design count as earned at signing).
          The line: what you would have paid. A whole new house splits this way; an addition or remodel rarely does, so tie its payments to finished work you can see.
        </p>
      </div>
    </div>
  );
}
