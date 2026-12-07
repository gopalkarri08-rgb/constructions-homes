"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

/** The checks to run on a builder before signing. Saved to the house as builder_check. */
export const BUILDER_CHECKS = [
  { id: "license", label: "License is active", hint: "Look the builder up on your state's contractor licensing board, or your city's if the state does not license home builders. Match the exact business name and license number in the contract." },
  { id: "liability", label: "General liability insurance", hint: "Ask for a certificate of insurance sent to you directly by the insurance agent, naming you as certificate holder. Check the dates cover your build." },
  { id: "workers_comp", label: "Workers' compensation", hint: "Without it, an injured worker on your lot can become your problem. Ask for the certificate, or written proof they are exempt in your state." },
  { id: "bond", label: "Bond, if your state requires one", hint: "Some states require contractor bonds. Ask for the bond number and the surety company." },
  { id: "complaints", label: "Complaints and lawsuits checked", hint: "Search the licensing board's disciplinary actions, your county court records for the business name, and the Better Business Bureau." },
  { id: "references", label: "Three recent references called", hint: "Ask for owners of homes finished in the last two years. Ask: on budget? on time? how were problems handled? would you hire them again?" },
  { id: "permits", label: "Builder pulls the permits", hint: "The builder, not you, should be the permit holder. Owner-pulled permits can make you legally responsible for the work." },
];

export default function BuilderCheck({ initial, state }) {
  const [data, setData] = useState(initial || {});
  const [saving, setSaving] = useState(false);
  const search = (words) => `https://www.google.com/search?q=${encodeURIComponent(`${state || ""} ${words}`.trim())}`;

  async function save(next) {
    setData(next);
    setSaving(true);
    await fetch("/api/records", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "builder_check", data: next }),
    }).catch(() => {});
    setSaving(false);
  }

  const done = BUILDER_CHECKS.filter((check) => data[check.id]).length;
  return (
    <div className="rounded-xl border border-line bg-ink-soft p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display text-lg font-bold text-cream">Check the builder</p>
        <p className="text-sm tabular-nums text-cream-dim">{done}/{BUILDER_CHECKS.length} done{saving ? " · saving…" : ""}</p>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-cream">
          Builder&apos;s business name
          <input
            defaultValue={data.name || ""}
            onBlur={(event) => save({ ...data, name: event.target.value.slice(0, 120) })}
            className="mt-1 h-10 w-full rounded-lg border border-line bg-ink px-3 text-sm text-cream outline-none focus:border-gold"
          />
        </label>
        <label className="text-sm text-cream">
          License number
          <input
            defaultValue={data.license_number || ""}
            onBlur={(event) => save({ ...data, license_number: event.target.value.slice(0, 60) })}
            className="mt-1 h-10 w-full rounded-lg border border-line bg-ink px-3 text-sm text-cream outline-none focus:border-gold"
          />
        </label>
      </div>
      <p className="mt-3 text-sm text-cream-dim">
        Find your state&apos;s board:{" "}
        <a href={search("residential contractor license lookup")} target="_blank" rel="noreferrer" className="font-semibold text-gold">
          {state ? `${state} contractor license lookup` : "contractor license lookup"}
        </a>
        {data.name ? (
          <>
            {" · "}
            <a href={`https://www.google.com/search?q=${encodeURIComponent(`"${data.name}" ${state || ""} lawsuit OR complaint`)}`} target="_blank" rel="noreferrer" className="font-semibold text-gold">
              search complaints
            </a>
          </>
        ) : null}
      </p>
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {BUILDER_CHECKS.map((check) => (
          <li key={check.id} className="flex gap-3 py-3">
            <button
              type="button"
              onClick={() => save({ ...data, [check.id]: !data[check.id] })}
              className="mt-0.5 shrink-0"
              aria-pressed={Boolean(data[check.id])}
              aria-label={`Mark "${check.label}" as done`}
            >
              {data[check.id] ? <CheckCircle2 className="h-5 w-5 text-[#15803d]" aria-hidden /> : <Circle className="h-5 w-5 text-cream-dim" aria-hidden />}
            </button>
            <div>
              <p className={`text-sm font-semibold ${data[check.id] ? "text-cream-dim line-through" : "text-cream"}`}>{check.label}</p>
              <p className="mt-0.5 text-sm leading-6 text-cream-dim">{check.hint}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
