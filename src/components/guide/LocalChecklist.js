"use client";

import { useSyncExternalStore } from "react";
import ProgressRing from "./ProgressRing";
import { textStore } from "./localStore";

function parse(raw, length) {
  const flags = Array(length).fill(false);
  if (!raw) return flags;
  try {
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved)) return flags;
    return flags.map((_, index) => Boolean(saved[index]));
  } catch {
    return flags;
  }
}

export default function LocalChecklist({ storageKey, items, label = "verified" }) {
  const store = textStore(storageKey);
  const raw = useSyncExternalStore(store.subscribe, store.get, () => null);
  const flags = parse(raw, items.length);
  const done = flags.filter(Boolean).length;

  function toggle(index) {
    const next = flags.map((value, itemIndex) => (itemIndex === index ? !value : value));
    store.set(JSON.stringify(next));
  }

  return (
    <div>
      <ProgressRing done={done} total={items.length} label={label} />
      <ul className="mt-4 space-y-2">
        {items.map((line, index) => (
          <li key={line}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink px-3 py-3">
              <input
                type="checkbox"
                checked={flags[index]}
                onChange={() => toggle(index)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#9dccb0]"
              />
              <span className={`max-w-prose text-base leading-6 ${flags[index] ? "text-cream-dim line-through" : "text-cream"}`}>
                {line}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
