"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { textStore } from "./localStore";

/**
 * A check's done state. variant "box" is the checkbox beside the title; "button" is the
 * "Mark done" button at the end of an opened check. Both stay in sync on the page.
 */
export default function ItemTick({ stageSlug, subStageSlug, itemSlug, initial = false, label, endpoint = "/api/checks", variant = "box" }) {
  const router = useRouter();
  const store = textStore(`tick:${stageSlug}:${subStageSlug}:${itemSlug}`);
  const local = useSyncExternalStore(store.subscribe, store.get, () => null);
  const [override, setOverride] = useState(null);
  const on = override != null ? override : local == null ? initial : local === "1";
  const eventKey = `${stageSlug}:${subStageSlug}:${itemSlug}`;
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    function sync(event) {
      if (event.detail?.key === eventKey) setOverride(event.detail.value);
    }
    window.addEventListener("item-tick", sync);
    return () => window.removeEventListener("item-tick", sync);
  }, [eventKey]);

  async function toggle(event) {
    const next = !on;
    const announce = (value) => window.dispatchEvent(new CustomEvent("item-tick", { detail: { key: eventKey, value } }));
    announce(next);
    if (variant === "button" && next) {
      // Close this check and bring the next one into view.
      const row = event?.currentTarget?.closest("li");
      const details = row?.querySelector("details");
      if (details) details.open = false;
      row?.nextElementSibling?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setBusy(true);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stageSlug, subStageSlug, itemSlug, checked: next }),
    }).catch(() => null);
    setBusy(false);
    if (!response) {
      announce(null);
      return;
    }
    if (response.ok) {
      store.set(null);
      router.refresh();
      return;
    }
    if (response.status === 503) {
      store.set(next ? "1" : "0");
      announce(null);
      return;
    }
    announce(null);
  }

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={toggle}
        disabled={busy}
        className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold sm:w-auto ${
          on ? "border border-line text-cream-dim hover:text-cream" : "bg-[#15803d] text-white hover:bg-[#166534]"
        } disabled:opacity-60`}
      >
        {busy ? "Saving…" : on ? "Done ✓ · Undo" : "Mark this check done"}
      </button>
    );
  }

  return (
    <label className="inline-flex h-11 w-11 shrink-0 items-center justify-center">
      <input
        type="checkbox"
        checked={on}
        onChange={toggle}
        aria-label={label}
        className="h-5 w-5 cursor-pointer accent-[#15803d]"
      />
    </label>
  );
}
