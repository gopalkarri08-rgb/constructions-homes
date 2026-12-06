"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * After a visitor signs up, copy ticks they made on this device (before they
 * had an account) into their account, then clear the local copies.
 */
export default function SyncLocalTicks({ stageSlug, endpoint }) {
  const router = useRouter();
  useEffect(() => {
    let keys = [];
    try {
      const prefix = `tick:${stageSlug}:`;
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix) && localStorage.getItem(key) === "1") keys.push(key);
      }
    } catch {
      return;
    }
    if (!keys.length) return;
    (async () => {
      let saved = 0;
      for (const key of keys) {
        const [, , subStageSlug, itemSlug] = key.split(":");
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stageSlug, subStageSlug, itemSlug, checked: true }),
        }).catch(() => null);
        if (response?.ok) {
          try {
            localStorage.removeItem(key);
          } catch {}
          saved += 1;
        }
      }
      if (saved) router.refresh();
    })();
  }, [stageSlug, endpoint, router]);
  return null;
}
