"use client";

import { useState } from "react";

export default function EmailPreference({ initial }) {
  const [on, setOn] = useState(initial !== false);
  const [note, setNote] = useState("");
  async function toggle() {
    const next = !on;
    setOn(next);
    const response = await fetch("/api/email/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weekly: next }),
    }).catch(() => null);
    if (!response?.ok) {
      setOn(!next);
      setNote("Could not save. Try again.");
    } else setNote(next ? "Weekly email is on." : "Weekly email is off.");
  }
  return (
    <div className="rounded-xl border border-line bg-ink-soft p-5">
      <label className="flex cursor-pointer items-start gap-3">
        <input type="checkbox" checked={on} onChange={toggle} className="mt-1 h-5 w-5 accent-[#c2410c]" />
        <span>
          <span className="block font-semibold text-cream">Weekly email and reminders</span>
          <span className="block text-sm text-cream-dim">Three checks for the stage you are in each week, a heads-up before a scheduled stage starts, and a lien waiver reminder before a payment is due.</span>
        </span>
      </label>
      {note ? <p className="mt-2 text-xs text-cream-dim">{note}</p> : null}
    </div>
  );
}
