"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { textStore } from "./localStore";

export default function ItemTick({ stageSlug, subStageSlug, itemSlug, initial = false, label, endpoint = "/api/checks" }) {
  const router = useRouter();
  const store = textStore(`tick:${stageSlug}:${subStageSlug}:${itemSlug}`);
  const local = useSyncExternalStore(store.subscribe, store.get, () => null);
  const [override, setOverride] = useState(null);
  const on = override != null ? override : local == null ? initial : local === "1";

  async function toggle() {
    const next = !on;
    setOverride(next);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stageSlug, subStageSlug, itemSlug, checked: next }),
    });
    if (response.ok) {
      store.set(null);
      router.refresh();
      return;
    }
    if (response.status === 503) {
      store.set(next ? "1" : "0");
      setOverride(null);
      return;
    }
    setOverride(null);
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
