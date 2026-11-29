"use client";

import { AlertTriangle, CheckCircle2, ClipboardList, ShieldAlert } from "lucide-react";
import { useState } from "react";
import CopyQuestions from "./CopyQuestions";
import FoldCard from "./FoldCard";
import LocalChecklist from "./LocalChecklist";

const TABS = [
  ["guide", "Guide"],
  ["checklist", "Checklist"],
  ["flags", "Red flags"],
  ["ask", "Ask builder"],
];

function firstSentence(text) {
  const match = String(text).match(/^.{20,140}?[.!?]/);
  return match ? match[0] : String(text).slice(0, 140);
}

export default function ItemBoard({ storageKey, what, best, minimum, howToCheck, redFlags, questions }) {
  const [tab, setTab] = useState("guide");

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Check sections">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`inline-flex h-11 shrink-0 items-center rounded-full px-4 text-sm hover:border-gold/40 ${
              tab === id ? "bg-cream text-ink" : "border border-line text-cream"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "guide" ? (
        <div className="mt-5 space-y-3">
          <FoldCard icon={ClipboardList} title="What it is" summary={firstSentence(what)}>
            {what}
          </FoldCard>
          <FoldCard
            icon={CheckCircle2}
            title="Best practice"
            summary={firstSentence(best)}
            className="border-[#9dccb0]/40 bg-[#9dccb0]/10 text-[#9dccb0]"
          >
            <span className="text-cream">{best}</span>
          </FoldCard>
          <FoldCard
            icon={ShieldAlert}
            title="Minimum acceptable"
            summary={firstSentence(minimum)}
            className="border-[#e2c07a]/40 bg-[#e2c07a]/10 text-[#e2c07a]"
          >
            <span className="text-cream">{minimum}</span>
          </FoldCard>
        </div>
      ) : null}
      {tab === "checklist" ? (
        <div className="mt-5">
          <LocalChecklist storageKey={storageKey} items={howToCheck} label="verified" />
        </div>
      ) : null}
      {tab === "flags" ? (
        <ul className="mt-5 space-y-3">
          {redFlags.map((line) => (
            <li key={line} className="flex gap-3 rounded-2xl border border-[#e7a08f]/40 bg-[#e7a08f]/10 px-4 py-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#e7a08f]" aria-hidden />
              <p className="max-w-prose text-base font-semibold leading-6 text-cream">{line}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {tab === "ask" ? (
        <div className="mt-5">
          <CopyQuestions items={questions} />
        </div>
      ) : null}
    </div>
  );
}
