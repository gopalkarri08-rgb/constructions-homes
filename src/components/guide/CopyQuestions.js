"use client";

import { Check, Copy, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function CopyQuestions({ items }) {
  const [copied, setCopied] = useState("");

  async function copy(line) {
    try {
      await navigator.clipboard.writeText(line);
      setCopied(line);
    } catch {
      setCopied("");
    }
  }

  return (
    <ul className="space-y-3">
      {items.map((line) => (
        <li key={line} className="flex items-start gap-3 rounded-2xl rounded-tl-md border border-[#7eb6d6]/30 bg-[#7eb6d6]/10 px-4 py-3">
          <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9fd0ea]" aria-hidden />
          <p className="max-w-prose flex-1 text-base leading-6 text-cream">{line}</p>
          <button
            type="button"
            onClick={() => copy(line)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-cream"
            aria-label={copied === line ? "Copied" : "Copy question"}
          >
            {copied === line ? <Check className="h-4 w-4 text-[#9dccb0]" /> : <Copy className="h-4 w-4" />}
          </button>
        </li>
      ))}
    </ul>
  );
}
