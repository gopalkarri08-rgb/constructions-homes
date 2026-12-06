"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SkipStep({ stageSlug, subStageSlug, initial = false }) {
  const router = useRouter();
  const [skipped, setSkipped] = useState(initial);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function toggle() {
    const next = !skipped;
    setSkipped(next);
    setNote("");
    setPending(true);
    const response = await fetch("/api/skips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stageSlug, subStageSlug, skipped: next }),
    });
    setPending(false);
    if (!response.ok) {
      setSkipped(!next);
      const data = await response.json().catch(() => ({}));
      setNote(data.error || "Could not save skip.");
      return;
    }
    router.refresh();
  }

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        className="inline-flex h-9 items-center rounded-md border border-line px-3 text-xs font-medium text-cream-dim hover:text-cream disabled:opacity-60"
      >
        {skipped ? "Undo skip" : "Not in my build"}
      </button>
      {note ? <p className="mt-2 text-xs text-[#991b1b]">{note}</p> : null}
    </div>
  );
}
