"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Minus, MessageCircle } from "lucide-react";
import AssistantPanel from "@/components/guide/AssistantPanel";

/**
 * Floating "Ask about this stage" launcher. Collapsed it is a small button in the
 * bottom-right corner; open it is a chat card that stays on screen while scrolling.
 */
export default function AssistantWidget({ stageSlug, stageTitle, paid }) {
  const [open, setOpen] = useState(false);
  // On phones the label shrinks to an icon while scrolling down, so it does not cover the checklist.
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setCompact(y > last && y > 120);
      last = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) {
    return (
      <>
        {/* Room at the end of the page so the last checks are never under the button. */}
        <div aria-hidden className="h-20 sm:h-0" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask about this stage"
          className={`no-print fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-gold text-sm font-semibold text-white shadow-lg ring-1 ring-black/5 transition-all hover:bg-gold-bright ${
            compact ? "w-12 justify-center px-0 sm:w-auto sm:pl-4 sm:pr-5" : "pl-4 pr-5"
          }`}
          aria-expanded="false"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
          <span className={compact ? "hidden sm:inline" : ""}>Ask about this stage</span>
        </button>
      </>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={`Ask about ${stageTitle}`}
      className="no-print fixed inset-x-3 bottom-3 z-40 flex max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[26rem]"
    >
      <header className="flex items-center justify-between gap-3 border-b border-line bg-cream px-4 py-3 text-white">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <MessageCircle className="h-4 w-4 text-[#fb923c]" aria-hidden /> Ask about this stage
          </p>
          <p className="truncate text-xs text-white/70">{stageTitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10"
          aria-label="Minimise"
        >
          <Minus className="h-5 w-5" aria-hidden />
        </button>
      </header>
      <div className="overflow-y-auto p-4">
        {paid ? (
          <>
            <p className="mb-3 text-sm leading-6 text-cream-dim">
              Ask what to look for, or add a photo from site. Answers use this stage&apos;s checklist.
            </p>
            <AssistantPanel stageSlug={stageSlug} scopeLabel={stageTitle} />
          </>
        ) : (
          <div className="space-y-3 text-sm leading-6 text-cream-dim">
            <p>
              Upload a photo from site or ask a question, and get an answer based on this stage&apos;s checklist.
            </p>
            <Link
              href="/pricing"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright"
            >
              Included with every paid plan
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
