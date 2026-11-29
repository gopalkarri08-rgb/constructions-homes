"use client";

import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Clock3,
  Hammer,
  MessageCircle,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import CopyQuestions from "./CopyQuestions";
import FoldCard from "./FoldCard";
import ItemTick from "./ItemTick";
import LocalChecklist from "./LocalChecklist";
import SkipStep from "./SkipStep";

const TABS = [
  ["overview", "Overview"],
  ["checklist", "Checklist"],
  ["flags", "Red flags"],
  ["ask", "Ask builder"],
  ["materials", "Materials"],
];

function statusOf(step) {
  if (step.skipped) return "skipped";
  if (step.total > 0 && step.done >= step.total) return "done";
  if (step.done > 0) return "in progress";
  return "not started";
}

const STATUS_STYLE = {
  done: "border-[#9dccb0]/50 text-[#9dccb0]",
  "in progress": "border-gold/60 text-gold",
  "not started": "border-white/15 text-cream-dim",
  skipped: "border-white/15 text-cream-dim",
};

function firstSentence(text) {
  const match = String(text).match(/^.{20,140}?[.!?]/);
  return match ? match[0] : String(text).slice(0, 140);
}

export default function StageBoard({ stageSlug, brief, steps }) {
  const [tab, setTab] = useState("overview");
  const [open, setOpen] = useState(steps.find((step) => statusOf(step) === "in progress")?.slug || steps[0]?.slug || "");

  const openIndex = Math.max(0, steps.findIndex((step) => step.slug === open));
  const previousStep = steps[openIndex - 1] ?? null;
  const followingStep = steps[openIndex + 1] ?? null;

  function showStep(slug) {
    setTab("overview");
    setOpen(slug);
  }

  return (
    <div>
      <nav
        aria-label="Steps in this stage"
        className="sticky top-16 z-30 -mx-1 mb-4 flex gap-1 overflow-x-auto bg-ink/95 py-2"
      >
        {steps.map((step, index) => {
          const current = step.slug === open && tab === "overview";
          return (
            <button
              key={step.slug}
              type="button"
              onClick={() => showStep(step.slug)}
              aria-current={current ? "step" : undefined}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm ${
                current ? "bg-cream text-ink" : "text-cream-dim hover:text-cream"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          );
        })}
      </nav>
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Stage sections">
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

      {tab === "overview" ? (
        <div className="mt-5 space-y-4">
          <section className="max-w-prose border-l-2 border-gold/70 pl-4">
            <div className="flex items-center gap-2 text-gold">
              <Sparkles className="h-5 w-5" aria-hidden />
              <h2 className="font-display text-xl font-semibold">Why it matters</h2>
            </div>
            <ul className="mt-3 space-y-2">
              {brief.why.map((line) => (
                <li key={line} className="max-w-prose text-base leading-6 text-cream">
                  {line}
                </li>
              ))}
            </ul>
          </section>
          <FoldCard icon={Hammer} title="What happens in this stage" summary={firstSentence(brief.happens)}>
            {brief.happens}
          </FoldCard>
          <FoldCard
            icon={CheckCircle2}
            title="Best practice"
            summary={firstSentence(brief.best)}
            className="text-[#9dccb0]"
          >
            <span className="text-cream">{brief.best}</span>
          </FoldCard>
          <FoldCard
            icon={ShieldAlert}
            title="Minimum acceptable"
            summary={firstSentence(brief.minimum)}
            className="text-[#e2c07a]"
          >
            <span className="text-cream">{brief.minimum}</span>
          </FoldCard>
          <section className="max-w-prose py-2">
            <div className="flex items-center gap-2 text-cream">
              <Clock3 className="h-5 w-5 text-gold" aria-hidden />
              <h2 className="font-display text-xl font-semibold">Duration and dependencies</h2>
            </div>
            <ol className="mt-4 space-y-3">
              {steps.map((step, index) => (
                <li key={step.slug} className="flex gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-base text-cream">{step.title}</span>
                    {step.timeHint ? (
                      <span className="mt-1 inline-flex rounded-full border border-gold/30 px-2 py-0.5 text-xs text-gold">
                        {step.timeHint}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 max-w-prose text-base leading-7 text-cream-dim">{brief.duration}</p>
          </section>
          <ol className="space-y-3" aria-label="Steps in this stage">
            {steps.map((step, index) => {
              const status = statusOf(step);
              const expanded = open === step.slug;
              const pct = step.total > 0 ? Math.round((step.done / step.total) * 100) : 0;
              return (
                <li key={step.slug} id={`step-${step.slug}`} className="border-b border-line py-4">
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? "" : step.slug)}
                    aria-expanded={expanded}
                    className="flex min-h-11 w-full items-start gap-3 text-left"
                  >
                    <span className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${STATUS_STYLE[status]}`}>
                      {status === "done" ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-xs uppercase tracking-[0.14em] text-cream-dim">
                          {String(index + 1).padStart(2, "0")} · {status}
                        </span>
                        {step.optional ? (
                          <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-gold">
                            Optional
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-1 block font-display text-2xl font-semibold leading-tight text-cream">
                        {step.title}
                      </span>
                      <span className="mt-1 block max-w-prose text-sm leading-6 text-cream-dim">{step.summary}</span>
                      {status !== "skipped" ? (
                        <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
                          <span className="block h-full rounded-full bg-[#9dccb0]" style={{ width: `${pct}%` }} />
                        </span>
                      ) : null}
                    </span>
                  </button>
                  {expanded ? (
                    <div className="mt-4 max-w-prose pl-11">
                      <ul className="space-y-2">
                        {step.why.map((line) => (
                          <li key={line} className="text-base leading-7 text-cream">
                            {line}
                          </li>
                        ))}
                      </ul>
                      {step.optional ? (
                        <div className="mt-3">
                          <SkipStep stageSlug={stageSlug} subStageSlug={step.slug} initial={step.skipped} />
                        </div>
                      ) : null}
                      {step.skipped ? null : (
                        <ul className="mt-4 divide-y divide-white/10">
                          {step.items.map((entry) => (
                            <li key={entry.slug} className="flex min-h-11 items-center gap-1">
                              <ItemTick
                                stageSlug={stageSlug}
                                subStageSlug={step.slug}
                                itemSlug={entry.slug}
                                initial={entry.checked}
                                label={`Mark ${entry.title} as checked`}
                              />
                              <Link
                                href={`/stage/${stageSlug}/${step.slug}/${entry.slug}`}
                                className="inline-flex min-h-11 flex-1 items-center text-base text-cream underline decoration-transparent underline-offset-4 hover:decoration-current"
                              >
                                {entry.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-4 flex flex-wrap gap-4">
                        {previousStep ? (
                          <button type="button" onClick={() => showStep(previousStep.slug)} className="inline-flex h-11 items-center text-sm text-gold">
                            ← {previousStep.title}
                          </button>
                        ) : null}
                        {followingStep ? (
                          <button type="button" onClick={() => showStep(followingStep.slug)} className="inline-flex h-11 items-center text-sm text-gold">
                            {followingStep.title} →
                          </button>
                        ) : null}
                        <Link href={`/stage/${stageSlug}/${step.slug}`} className="inline-flex h-11 items-center text-sm text-cream-dim">
                          Full step
                        </Link>
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}

      {tab === "checklist" ? (
        <div className="mt-5">
          <LocalChecklist storageKey={`stage-check:${stageSlug}`} items={brief.checklist} label="checked" />
        </div>
      ) : null}

      {tab === "flags" ? (
        <ul className="mt-5 space-y-3">
          {brief.redFlags.map((line) => (
            <li key={line} className="flex max-w-prose gap-3 py-2">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#e7a08f]" aria-hidden />
              <p className="max-w-prose text-base font-medium leading-6 text-cream">{line}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {tab === "ask" ? (
        <div className="mt-5 space-y-6">
          <div>
            <h2 className="mb-3 flex items-center gap-2 font-display text-xl text-cream">
              <MessageCircle className="h-5 w-5 text-[#9fd0ea]" aria-hidden />
              Questions to ask your builder
            </h2>
            <CopyQuestions items={brief.questions} />
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl text-cream">Suggested questions for the assistant</h2>
            <CopyQuestions items={brief.assistantQuestions} />
          </div>
        </div>
      ) : null}

      {tab === "materials" ? (
        <ul className="mt-5 space-y-3">
          {brief.materials.map((line) => (
            <li key={line} className="max-w-prose border-t border-line py-4">
              <span className="rounded-full border border-gold/30 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-gold">
                Trade-off
              </span>
              <p className="mt-3 max-w-prose text-base leading-7 text-cream">{line}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
