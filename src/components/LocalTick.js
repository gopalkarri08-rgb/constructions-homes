"use client";

import { useSyncExternalStore } from "react";
import { textStore } from "./guide/localStore";

/** A checkbox remembered on this device only. Used on free public checklists. */
export default function LocalTick({ storageKey, label }) {
  const store = textStore(storageKey);
  const value = useSyncExternalStore(store.subscribe, store.get, () => null);
  return (
    <input
      type="checkbox"
      checked={value === "1"}
      onChange={(event) => store.set(event.target.checked ? "1" : null)}
      aria-label={label}
      className="mt-1 h-5 w-5 shrink-0 accent-[#15803d]"
    />
  );
}
