"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/components/Tracker";

const field = "h-10 w-full rounded-lg border border-line bg-panel px-3 text-sm text-cream";

function num(text) {
  const n = Number(String(text).replace(/[$,\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}
function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n || 0);
}

/**
 * items: [{ id, title, qtyLabel, qtyUnit, perUnit: bool, defaultQty, levels: { economy: [lo, hi], standard: [...], premium: [...] }, unit, source }]
 */
export default function AllowanceTool({ items }) {
  const [rows, setRows] = useState(() => Object.fromEntries(items.map((it) => [it.id, { allowance: "", qty: String(it.defaultQty ?? "") }])));
  const tracked = useRef(false);

  useEffect(() => {
    if (!tracked.current && Object.values(rows).some((r) => r.allowance)) {
      tracked.current = true;
      track("tool_used", { tool: "allowances" });
    }
  }, [rows]);

  function set(id, key, value) {
    setRows((all) => ({ ...all, [id]: { ...all[id], [key]: value } }));
  }

  return (
    <div className="space-y-4">
      {items.map((it) => {
        const row = rows[it.id];
        const allowance = num(row.allowance);
        const qty = it.perUnit ? num(row.qty) : 1;
        const ranges = Object.fromEntries(Object.entries(it.levels).map(([level, [lo, hi]]) => [level, [lo * qty, hi * qty]]));
        const verdict = (() => {
          if (!allowance || (it.perUnit && !qty)) return null;
          const [eLo] = ranges.economy;
          const [sLo, sHi] = ranges.standard;
          const [, pHi] = ranges.premium;
          if (allowance < eLo) return { tone: "bad", text: "Below even the economy range. Expect to pay the difference, or ask the builder what this buys." };
          if (allowance < sLo) return { tone: "warn", text: "Covers economy-level choices. If you want mid-range, plan for an overage." };
          if (allowance < (sLo + sHi) / 2) return { tone: "warn", text: "At the low end of the mid-range. Fine for simpler choices; most upgrades will go over. Confirm it includes installation, delivery and tax." };
          if (allowance <= sHi) return { tone: "ok", text: "Within the typical mid-range. Confirm it includes installation, delivery and tax." };
          if (allowance <= pHi) return { tone: "ok", text: "Room for premium choices. Check the builder is not padding the price with a high allowance." };
          return { tone: "ok", text: "Above the premium range shown. Make sure unspent allowance is credited back to you." };
        })();
        return (
          <div key={it.id} className="rounded-xl border border-line bg-ink-soft p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-cream">{it.title}</p>
              <p className="text-xs text-cream-dim">{it.unit}</p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_2fr]">
              <label className="text-xs text-cream-dim">
                Allowance in your contract ($)
                <input className={`${field} mt-1`} inputMode="decimal" value={row.allowance} onChange={(e) => set(it.id, "allowance", e.target.value)} />
              </label>
              {it.perUnit ? (
                <label className="text-xs text-cream-dim">
                  {it.qtyLabel}
                  <input className={`${field} mt-1`} inputMode="decimal" value={row.qty} onChange={(e) => set(it.id, "qty", e.target.value)} />
                </label>
              ) : (
                <div />
              )}
              <div className="grid grid-cols-3 gap-2 text-xs">
                {["economy", "standard", "premium"].map((level) => (
                  <div key={level} className="rounded-lg border border-line px-2 py-1.5">
                    <p className="capitalize text-cream-dim">{level}</p>
                    <p className="tabular-nums text-cream">
                      {qty ? `${money(ranges[level][0])}${ranges[level][1] !== ranges[level][0] ? `–${money(ranges[level][1])}` : ""}` : "—"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {verdict ? (
              <p className={`mt-3 text-sm ${verdict.tone === "bad" ? "text-[#b91c1c]" : verdict.tone === "warn" ? "text-[#b45309]" : "text-[#15803d]"}`}>{verdict.text}</p>
            ) : null}
            <p className="mt-2 text-[0.7rem] text-cream-dim">
              Price source:{" "}
              <a href={it.source.url} target="_blank" rel="noreferrer" className="underline">{it.source.label}</a>
            </p>
          </div>
        );
      })}
    </div>
  );
}
