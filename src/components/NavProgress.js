"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * A thin bar at the top of the page that starts the moment an internal link is clicked
 * and finishes when the new page arrives, so a click never looks like nothing happened.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const search = useSearchParams();
  const [phase, setPhase] = useState("idle"); // idle | start | grow | done

  useEffect(() => {
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target?.closest?.("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      setPhase("start");
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase("grow")));
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    setPhase((current) => (current === "idle" ? current : "done"));
    const timer = setTimeout(() => setPhase((current) => (current === "done" ? "idle" : current)), 400);
    return () => clearTimeout(timer);
  }, [pathname, search]);

  if (phase === "idle") return null;
  const width = phase === "start" ? "8%" : phase === "grow" ? "85%" : "100%";
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]" role="progressbar" aria-label="Loading page" aria-busy={phase !== "done"}>
      <div
        className="h-full bg-gold shadow-[0_0_8px_rgba(194,65,12,0.6)]"
        style={{
          width,
          opacity: phase === "done" ? 0 : 1,
          transition: phase === "grow" ? "width 8s cubic-bezier(0.1, 0.7, 0.2, 1)" : "width 200ms ease-out, opacity 300ms ease 150ms",
        }}
      />
    </div>
  );
}
