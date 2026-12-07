"use client";

import { useState } from "react";

/** First one or two dollar figures in a price string, e.g. "$350–$800" → [350, 800]. */
function parseRange(text) {
  const head = String(text || "").split(";")[0];
  const numbers = [...head.matchAll(/\$\s?([\d,]+(?:\.\d+)?)/g)].map((m) => Number(m[1].replace(/,/g, "")));
  if (!numbers.length) return null;
  return [numbers[0], numbers[1] ?? numbers[0]];
}

/**
 * The owner types the allowance from their contract, in the same unit as the prices,
 * and sees which levels it realistically buys.
 * levels: [{ tier, label, price }]
 */
export default function AllowanceCheck({ levels, unit }) {
  const [value, setValue] = useState("");
  const allowance = Number(String(value).replace(/[$,\s]/g, "")) || 0;
  const rows = levels.map((level) => ({ ...level, range: parseRange(level.price) })).filter((level) => level.range);
  if (rows.length < 2) return null;

  function verdict([low, high]) {
    if (!allowance) return null;
    if (allowance >= high) return { text: "Covered", tone: "text-[#15803d]" };
    if (allowance >= low) return { text: "Covers the lower end", tone: "text-[#b45309]" };
    return { text: "Below this level", tone: "text-[#b91c1c]" };
  }

  return (
    <div className="mt-4 rounded-lg border border-line bg-ink p-4">
      <label className="block text-sm font-semibold text-cream">
        Check your allowance
        <span className="mt-0.5 block text-xs font-normal text-cream-dim">
          Type the allowance from your contract, {unit}. Allowances are often set low.
        </span>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          inputMode="decimal"
          placeholder="e.g. 500"
          className="mt-2 h-10 w-40 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold/70"
        />
      </label>
      {allowance ? (
        <ul className="mt-3 space-y-1 text-sm">
          {rows.map((row) => {
            const result = verdict(row.range);
            return (
              <li key={row.tier} className="flex flex-wrap gap-x-2">
                <span className="w-24 text-cream-dim">{row.label}</span>
                <span className="tabular-nums text-cream">{row.price}</span>
                <span className={`font-semibold ${result.tone}`}>{result.text}</span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
