"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/components/Tracker";

const field = "mt-1 h-11 w-full rounded-lg border border-line bg-panel px-3 text-base text-cream";

function num(text) {
  const n = Number(String(text).replace(/[$,%\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}
function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n || 0);
}

/** Bands for overhead-and-profit markup on the direct cost of changed work. */
function band(markup, remodel) {
  const high = remodel ? 40 : 30;
  const typicalLow = remodel ? 20 : 15;
  const typicalHigh = remodel ? 35 : 25;
  if (markup < typicalLow) return { tone: "ok", title: "On the low side", text: "Lower than most builders charge. Check the cost side is complete (labor, materials, permits, any delay to the schedule)." };
  if (markup <= typicalHigh) return { tone: "ok", title: "In the common range", text: `Builders commonly add about ${typicalLow}–${typicalHigh}% on ${remodel ? "remodel" : "new-build"} change orders. The rate should match what your contract says.` };
  if (markup <= high) return { tone: "warn", title: "On the high side", text: "Higher than common. Ask to see the sub and supplier quotes behind the cost, and check the rate your contract sets for changes." };
  return { tone: "bad", title: "High", text: "Well above common ranges. Ask for the itemized cost with quotes, and compare with the markup your contract allows. You can negotiate before you sign the change." };
}

export default function MarkupTool() {
  const [cost, setCost] = useState("4,000");
  const [price, setPrice] = useState("5,600");
  const [contractRate, setContractRate] = useState("");
  const [remodel, setRemodel] = useState(false);
  const tracked = useRef(false);

  const c = num(cost);
  const p = num(price);
  const markup = c && p ? ((p - c) / c) * 100 : 0;
  const margin = p ? ((p - c) / p) * 100 : 0;
  const rate = num(contractRate);
  const result = c && p && p >= c ? band(markup, remodel) : null;

  useEffect(() => {
    if (!tracked.current && (cost !== "4,000" || price !== "5,600")) {
      tracked.current = true;
      track("tool_used", { tool: "markup" });
    }
  }, [cost, price]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <label className="block text-sm font-medium text-cream">
          What the work costs the builder
          <span className="block text-xs font-normal text-cream-dim">Sub and supplier quotes, labor and materials. Ask for them.</span>
          <input className={field} inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} />
        </label>
        <label className="block text-sm font-medium text-cream">
          What the builder is charging you
          <input className={field} inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label className="block text-sm font-medium text-cream">
          Markup your contract sets for changes (optional)
          <input className={field} inputMode="decimal" placeholder="%" value={contractRate} onChange={(e) => setContractRate(e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-sm text-cream">
          <input type="checkbox" checked={remodel} onChange={(e) => setRemodel(e.target.checked)} className="h-4 w-4 accent-gold" />
          This is a remodel or addition (markups usually run higher)
        </label>
      </div>
      <div aria-live="polite" className="rounded-xl border border-line bg-ink-soft p-6">
        {!result ? (
          <p className="text-cream-dim">Enter the cost and the price. The price must be at least the cost.</p>
        ) : (
          <>
            <p className="text-sm text-cream-dim">Markup on cost</p>
            <p className="font-display text-5xl font-extrabold text-cream">{markup.toFixed(1)}%</p>
            <p className="mt-1 text-sm text-cream-dim">
              {money(p - c)} on {money(c)}. As a share of the price (the builder&apos;s margin) that is {margin.toFixed(1)}%. Markup and margin are often mixed up: 25% markup is a 20% margin.
            </p>
            <p className={`mt-5 font-semibold ${result.tone === "bad" ? "text-[#b91c1c]" : result.tone === "warn" ? "text-[#b45309]" : "text-[#15803d]"}`}>{result.title}</p>
            <p className="mt-1 text-sm leading-6 text-cream">{result.text}</p>
            {rate ? (
              <p className="mt-4 rounded-lg border border-line px-4 py-3 text-sm leading-6 text-cream">
                {markup > rate + 0.5
                  ? `This is ${(markup - rate).toFixed(1)} points above the ${rate}% your contract allows. At ${rate}%, the price would be ${money(c * (1 + rate / 100))}.`
                  : `This is within the ${rate}% your contract allows.`}
              </p>
            ) : null}
            <ul className="mt-5 list-disc space-y-1 pl-5 text-sm leading-6 text-cream-dim">
              <li>Get the price in writing and sign it before the work starts.</li>
              <li>A credit for work removed should come off at the same markup.</li>
              <li>Ask whether the change moves the finish date, and by how much.</li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
