"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MoveInForm({ initial }) {
  const router = useRouter();
  const [value, setValue] = useState(initial || "");
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    setStatus("Saving…");
    const response = await fetch("/api/records", {
      method: "POST",
      headers: { "content-type": "application/json", "x-kind": "move_in" },
      body: JSON.stringify({ move_in_date: value || null }),
    }).catch(() => null);
    if (!response?.ok) return setStatus("Could not save. Try again.");
    setStatus(value ? "Saved. We will email you about 10½ months after this date." : "Removed.");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap items-end gap-2">
      <label className="text-sm text-cream">
        Move-in or closing date
        <input
          type="date"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="mt-1 block h-10 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
        />
      </label>
      <button type="submit" className="h-10 rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright">
        Save
      </button>
      {status ? <p className="w-full text-sm text-cream-dim" role="status">{status}</p> : null}
    </form>
  );
}
