"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EyeOff, Plus } from "lucide-react";

/** Switch a stage in or out of the owner's project. */
export default function StageToggle({ slug, included, className = "" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function flip() {
    setBusy(true);
    const response = await fetch("/api/records", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "stage_override", stage_slug: slug, included: !included }),
    }).catch(() => null);
    setBusy(false);
    if (!response?.ok) return setError("Could not save. Try again.");
    router.refresh();
  }

  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <button
        type="button"
        onClick={flip}
        disabled={busy}
        className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold disabled:opacity-60 ${
          included ? "border-line text-cream-dim hover:text-cream" : "border-gold text-gold hover:bg-panel"
        }`}
      >
        {included ? <EyeOff className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
        {busy ? "Saving…" : included ? "Not in my project" : "Add to my project"}
      </button>
      {error ? <span className="mt-1 text-xs text-[#b91c1c]">{error}</span> : null}
    </span>
  );
}
