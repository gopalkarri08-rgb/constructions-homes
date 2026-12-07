"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const field =
  "h-10 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold/70";

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

/**
 * A typical payment schedule built from the NAHB stage shares and the contract price.
 * `rows`: [{ slug, title, share }]. `canAdd`: show the button that creates the draws.
 */
export default function TypicalSchedule({ rows, initialTotal, canAdd, sources }) {
  const router = useRouter();
  const [total, setTotal] = useState(initialTotal ? String(initialTotal) : "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const amount = Number(String(total).replace(/[$,\s]/g, "")) || 0;

  async function add() {
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/records", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "draw_template", total: amount }),
    });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (!response.ok) {
      setMessage(data.error || "Could not add the schedule.");
      return;
    }
    router.refresh();
  }

  return (
    <div>
      <label className="block text-sm text-cream">
        Contract price for the build (not the land)
        <input
          value={total}
          onChange={(event) => setTotal(event.target.value)}
          inputMode="numeric"
          placeholder="e.g. 450000"
          className={`${field} mt-1.5 block w-56`}
        />
      </label>
      <table className="mt-4 w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="border-b border-line py-2 pr-3 font-semibold text-cream">Stage</th>
            <th className="border-b border-line px-3 py-2 text-right font-semibold text-cream">Typical share</th>
            <th className="border-b border-line py-2 pl-3 text-right font-semibold text-cream">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.slug}>
              <td className="border-b border-line py-2 pr-3 text-cream">{row.title}</td>
              <td className="border-b border-line px-3 py-2 text-right tabular-nums text-cream-dim">{row.share}%</td>
              <td className="border-b border-line py-2 pl-3 text-right font-medium tabular-nums text-cream">
                {amount ? usd((amount * row.share) / 100) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-5 text-cream-dim">
        Shares of construction cost from the NAHB 2024 cost survey (national averages). Your contract governs; a
        draw much larger than its share is paying ahead of the work. Many contracts also hold back 5–10% until the
        punch list is closed. Sources:{" "}
        {sources.map((source, index) => (
          <span key={source.url}>
            {index ? ", " : ""}
            <a href={source.url} target="_blank" rel="noreferrer" className="underline">{source.label}</a>
          </span>
        ))}
        .
      </p>
      {canAdd ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={add}
            disabled={busy || amount < 10000}
            className="inline-flex h-10 items-center rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-50"
          >
            {busy ? "Adding…" : "Add this as my payment schedule"}
          </button>
          <span className="text-xs text-cream-dim">Adds 8 planned payments you can edit to match your contract.</span>
          {message ? <span role="alert" className="text-sm text-[#991b1b]">{message}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
