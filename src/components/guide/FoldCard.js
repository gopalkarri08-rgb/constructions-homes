"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FoldCard({ icon: Icon, title, summary, children, className = "" }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={`max-w-prose border-b border-white/10 py-3 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex min-h-11 w-full items-start gap-3 rounded-xl text-left hover:bg-white/[0.03]"
      >
        {Icon ? <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> : null}
        <span className="min-w-0 flex-1">
          <span className="block font-display text-xl font-semibold text-cream">{title}</span>
          {!open && summary ? (
            <span className="mt-1 block max-w-prose text-sm leading-6 text-cream-dim">{summary}</span>
          ) : null}
        </span>
        <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-cream-dim transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open ? <div className="mt-3 max-w-prose pl-8 text-base leading-7 text-cream">{children}</div> : null}
    </section>
  );
}
