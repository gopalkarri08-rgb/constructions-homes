"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardList, Plus } from "lucide-react";
import ItemTick from "@/components/guide/ItemTick";

function AddToPunch({ item }) {
  const [state, setState] = useState("idle");
  async function add() {
    setState("busy");
    const response = await fetch("/api/punch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", title: item.title, stage_slug: item.stageSlug, item_key: `${item.stageSlug}:${item.subStageSlug}:${item.itemSlug}` }),
    }).catch(() => null);
    setState(response?.ok ? "added" : "error");
  }
  if (state === "added") {
    return <Link href="/punch-list" className="shrink-0 text-xs font-semibold text-[#15803d]">On the punch list</Link>;
  }
  return (
    <button
      type="button"
      onClick={add}
      disabled={state === "busy"}
      className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-line px-2.5 text-xs font-semibold text-cream disabled:opacity-60"
      aria-label={`Add "${item.title}" to the punch list`}
    >
      <Plus className="h-3.5 w-3.5" aria-hidden /> {state === "error" ? "Try again" : "Punch list"}
    </button>
  );
}

export default function WalkthroughList({ walks }) {
  const [active, setActive] = useState(walks[0]?.id);
  const walk = walks.find((w) => w.id === active) ?? walks[0];
  if (!walk) return null;
  const total = walk.groups.reduce((n, g) => n + g.items.length, 0);
  const done = walk.groups.reduce((n, g) => n + g.items.filter((i) => i.done).length, 0);

  return (
    <div>
      <div role="tablist" className="flex gap-2">
        {walks.map((w) => (
          <button
            key={w.id}
            role="tab"
            aria-selected={w.id === walk.id}
            onClick={() => setActive(w.id)}
            className={`h-11 flex-1 rounded-lg border px-3 text-sm font-semibold sm:flex-none ${w.id === walk.id ? "border-gold bg-gold/10 text-gold" : "border-line text-cream-dim"}`}
          >
            {w.title}
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-2xl text-sm text-cream-dim">{walk.when}</p>
      <p className="mt-2 text-sm font-semibold text-cream">{done} of {total} checked</p>
      {walk.groups.length === 0 ? (
        <p className="mt-6 text-cream-dim">None of these stages are open on your plan or in your project.</p>
      ) : (
        walk.groups.map((group) => (
          <section key={group.slug} className="mt-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-cream">
              <ClipboardList className="h-5 w-5 text-gold" aria-hidden /> {group.title}
            </h2>
            <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-ink-soft">
              {group.items.map((item) => (
                <li key={`${item.subStageSlug}:${item.itemSlug}`} className="flex items-start gap-2 px-2 py-2 sm:px-3">
                  <ItemTick stageSlug={item.stageSlug} subStageSlug={item.subStageSlug} itemSlug={item.itemSlug} initial={item.done} label={item.title} />
                  <div className="min-w-0 flex-1 py-2">
                    <Link href={`/stage/${item.stageSlug}#item-${item.itemSlug}`} className="font-medium text-cream hover:text-gold">{item.title}</Link>
                    {item.look ? <p className="mt-0.5 text-sm leading-6 text-cream-dim">{item.look}</p> : null}
                    {item.flag ? <p className="mt-0.5 text-sm leading-6 text-[#b45309]">Red flag: {item.flag}</p> : null}
                  </div>
                  <div className="py-2">
                    <AddToPunch item={item} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
