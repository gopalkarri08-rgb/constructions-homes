"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export default function TestEmailButton() {
  const [state, setState] = useState("");
  async function run() {
    setState("Sending…");
    const response = await fetch("/api/admin/test-email", { method: "POST" }).catch(() => null);
    const data = response ? await response.json().catch(() => ({})) : {};
    setState(response?.ok ? `Sent to ${data.to}. Check your inbox (and spam).` : `Failed: ${data.error || "no response"}`);
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={run} className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-ink-soft px-4 text-sm font-semibold text-cream hover:border-gold">
        <Mail className="h-4 w-4 text-gold" aria-hidden /> Send me a test weekly email
      </button>
      {state ? <span className="text-sm text-cream-dim">{state}</span> : null}
    </div>
  );
}
