"use client";

import { useEffect, useState } from "react";

/** A check's title, struck through while it is ticked. Follows the tick at once, before the page refreshes. */
export default function TickTitle({ stageSlug, subStageSlug, itemSlug, initial, children }) {
  const [override, setOverride] = useState(null);
  const eventKey = `${stageSlug}:${subStageSlug}:${itemSlug}`;
  useEffect(() => {
    setOverride(null);
  }, [initial]);
  useEffect(() => {
    function sync(event) {
      if (event.detail?.key === eventKey) setOverride(event.detail.value);
    }
    window.addEventListener("item-tick", sync);
    return () => window.removeEventListener("item-tick", sync);
  }, [eventKey]);
  const checked = override ?? initial;
  return (
    <span className={`text-[0.95rem] font-medium ${checked ? "text-cream-dim line-through decoration-cream/30" : "text-cream"}`}>
      {children}
    </span>
  );
}
