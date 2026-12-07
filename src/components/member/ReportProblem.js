"use client";

import { useState } from "react";
import { Flag } from "lucide-react";

/** "Report a problem with this check": a short note that goes to the site owner. */
export default function ReportProblem({ stageSlug, itemSlug, itemTitle }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  async function send(event) {
    event.preventDefault();
    if (text.trim().length < 5) return setStatus("Add a few words about what is wrong.");
    setStatus("Sending…");
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ stage_slug: stageSlug, item_slug: itemSlug, message: text.trim() }),
    }).catch(() => null);
    if (!response?.ok) return setStatus("Could not send. Try again.");
    setText("");
    setStatus("Thanks. We read every report.");
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 text-xs text-cream-dim hover:text-cream">
        <Flag className="h-3.5 w-3.5" aria-hidden /> Report a problem with this check
      </button>
    );
  }
  return (
    <form onSubmit={send} className="w-full space-y-2">
      <label className="block text-sm text-cream">
        What is wrong or missing in &ldquo;{itemTitle}&rdquo; for your house?
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={1000}
          rows={3}
          className="mt-1 w-full rounded-lg border border-line bg-ink-soft px-3 py-2 text-sm text-cream outline-none focus:border-gold"
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="h-9 rounded-lg bg-gold px-4 text-sm font-semibold text-white">Send</button>
        <button type="button" onClick={() => setOpen(false)} className="text-sm text-cream-dim">Cancel</button>
        {status ? <span className="text-sm text-cream-dim" role="status">{status}</span> : null}
      </div>
    </form>
  );
}
