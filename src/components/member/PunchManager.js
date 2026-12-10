"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Check, Link2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { askConfirm } from "@/lib/confirm-dialog";

const field = "mt-1 block h-11 w-full rounded-lg border border-line bg-panel px-3 text-base text-cream";

async function post(body, isForm = false) {
  const response = await fetch("/api/punch", isForm ? { method: "POST", body } : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  const data = response ? await response.json().catch(() => ({})) : {};
  return response?.ok ? data : { error: data.error || "Could not save. Check your connection." };
}

const STATUS = {
  open: { label: "Open", tone: "border-[#b45309]/30 text-[#b45309]" },
  fixed: { label: "Builder says fixed", tone: "border-[#1d4ed8]/30 text-[#1d4ed8]" },
  verified: { label: "Checked and done", tone: "border-[#15803d]/30 text-[#15803d]" },
};

function Item({ item, onChange }) {
  const [busy, setBusy] = useState(false);
  async function act(action) {
    if (action === "delete" && !(await askConfirm(`Delete "${item.title}"?`, { confirmLabel: "Delete", danger: true }))) return;
    setBusy(true);
    await post({ action, id: item.id });
    setBusy(false);
    onChange();
  }
  const status = STATUS[item.status];
  return (
    <li className="rounded-xl border border-line bg-ink-soft p-4">
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-cream">{item.title}</p>
          <p className="text-sm text-cream-dim">{[item.location, item.stage_title].filter(Boolean).join(" · ")}</p>
          {item.owner_note ? <p className="mt-1 text-sm text-cream">{item.owner_note}</p> : null}
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.tone}`}>{status.label}</span>
      </div>
      {item.photo_url || item.builder_photo_url ? (
        <div className="mt-3 flex flex-wrap gap-3">
          {item.photo_url ? (
            <figure>
              <img src={item.photo_url} alt={`Your photo of ${item.title}`} className="h-28 w-36 rounded-lg object-cover" />
              <figcaption className="mt-1 text-xs text-cream-dim">Your photo</figcaption>
            </figure>
          ) : null}
          {item.builder_photo_url ? (
            <figure>
              <img src={item.builder_photo_url} alt={`Builder's photo of the fix for ${item.title}`} className="h-28 w-36 rounded-lg object-cover" />
              <figcaption className="mt-1 text-xs text-cream-dim">Builder&apos;s photo</figcaption>
            </figure>
          ) : null}
        </div>
      ) : null}
      {item.builder_note ? <p className="mt-2 rounded-lg bg-panel px-3 py-2 text-sm text-cream">Builder: {item.builder_note}</p> : null}
      <div className="mt-3 flex flex-wrap gap-2">
        {item.status === "fixed" ? (
          <>
            <button type="button" disabled={busy} onClick={() => act("verify")} className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#15803d] px-3 text-sm font-semibold text-white disabled:opacity-60">
              <Check className="h-4 w-4" aria-hidden /> I checked it, it&apos;s done
            </button>
            <button type="button" disabled={busy} onClick={() => act("reopen")} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-semibold text-cream disabled:opacity-60">
              <RotateCcw className="h-4 w-4" aria-hidden /> Not fixed, reopen
            </button>
          </>
        ) : item.status === "verified" ? (
          <button type="button" disabled={busy} onClick={() => act("reopen")} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-sm text-cream-dim disabled:opacity-60">
            <RotateCcw className="h-4 w-4" aria-hidden /> Reopen
          </button>
        ) : (
          <button type="button" disabled={busy} onClick={() => act("verify")} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-sm text-cream disabled:opacity-60">
            <Check className="h-4 w-4" aria-hidden /> Mark done myself
          </button>
        )}
        <button type="button" disabled={busy} onClick={() => act("delete")} aria-label={`Delete ${item.title}`} className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-lg text-cream-dim hover:text-[#b91c1c]">
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </li>
  );
}

export default function PunchManager({ items, shares, stages, site }) {
  const router = useRouter();
  const formRef = useRef(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const refresh = () => router.refresh();

  async function add(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    form.set("action", "create");
    setBusy(true);
    setError("");
    const result = await post(form, true);
    setBusy(false);
    if (result.error) return setError(result.error);
    formRef.current?.reset();
    refresh();
  }

  async function share(event) {
    event.preventDefault();
    const label = new FormData(event.currentTarget).get("label");
    const result = await post({ action: "share_create", label });
    if (result.error) return setError(result.error);
    event.currentTarget?.reset?.();
    refresh();
  }

  async function copy(token) {
    try {
      await navigator.clipboard.writeText(`${site}/p/${token}`);
      setCopied(token);
      setTimeout(() => setCopied(""), 2000);
    } catch {}
  }

  const groups = [
    ["fixed", "Builder says fixed: check these"],
    ["open", "Open"],
    ["verified", "Done"],
  ];
  const live = shares.filter((s) => !s.revoked);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
      <div>
        <form ref={formRef} onSubmit={add} className="rounded-xl border border-line bg-ink-soft p-4">
          <p className="font-semibold text-cream">Add something to fix</p>
          <label className="mt-3 block text-sm text-cream-dim">
            What needs fixing
            <input name="title" required maxLength={200} placeholder="e.g. Nail pop above the stairs" className={field} />
          </label>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm text-cream-dim">
              Where
              <input name="location" maxLength={120} placeholder="Room, wall or outside" className={field} />
            </label>
            <label className="block text-sm text-cream-dim">
              Stage (optional)
              <select name="stage_slug" className={field} defaultValue="">
                <option value="">None</option>
                {stages.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
              </select>
            </label>
          </div>
          <label className="mt-3 block text-sm text-cream-dim">
            Note for the builder (optional)
            <input name="owner_note" maxLength={1000} className={field} />
          </label>
          <label className="mt-3 inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 text-sm text-cream">
            <Camera className="h-4 w-4" aria-hidden /> Add a photo
            <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" capture="environment" className="sr-only" />
          </label>
          {error ? <p role="alert" className="mt-3 text-sm text-[#b91c1c]">{error}</p> : null}
          <button type="submit" disabled={busy} className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-white disabled:opacity-60 sm:w-auto">
            <Plus className="h-4 w-4" aria-hidden /> {busy ? "Adding…" : "Add to the list"}
          </button>
        </form>

        {items.length === 0 ? (
          <p className="mt-6 text-cream-dim">Nothing on the list yet. Add items as you walk the house, or from the walkthrough lists.</p>
        ) : (
          groups.map(([status, title]) => {
            const list = items.filter((i) => i.status === status);
            if (!list.length) return null;
            return (
              <section key={status} className="mt-8">
                <h2 className="font-display text-lg font-bold text-cream">{title} ({list.length})</h2>
                <ul className="mt-3 space-y-3">
                  {list.map((item) => <Item key={item.id} item={item} onChange={refresh} />)}
                </ul>
              </section>
            );
          })
        )}
      </div>

      <aside className="h-fit rounded-xl border border-line bg-ink-soft p-5">
        <p className="flex items-center gap-2 font-semibold text-cream"><Link2 className="h-4 w-4 text-gold" aria-hidden /> Send the list to your builder</p>
        <p className="mt-2 text-sm leading-6 text-cream-dim">
          Your builder opens the link (no account), sees the open items and photos, and marks each one fixed with a note or photo. You then check it and confirm.
          They see only this list, not the rest of your project.
        </p>
        <form onSubmit={share} className="mt-4 flex gap-2">
          <input name="label" maxLength={80} placeholder="Who is it for?" className="h-10 min-w-0 flex-1 rounded-lg border border-line bg-panel px-3 text-sm text-cream" />
          <button type="submit" className="h-10 rounded-lg bg-gold px-3 text-sm font-semibold text-white">Create link</button>
        </form>
        <ul className="mt-4 space-y-2">
          {live.map((s) => (
            <li key={s.token} className="flex flex-wrap items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
              <span className="min-w-0 flex-1 truncate text-cream">{s.label || "Builder link"}</span>
              <a href={`/p/${s.token}`} target="_blank" rel="noreferrer" className="text-xs font-semibold text-gold">Open</a>
              <button type="button" onClick={() => copy(s.token)} className="text-xs font-semibold text-gold">{copied === s.token ? "Copied" : "Copy"}</button>
              <button
                type="button"
                onClick={async () => {
                  await post({ action: "share_revoke", token: s.token });
                  refresh();
                }}
                className="text-xs text-cream-dim hover:text-[#b91c1c]"
              >
                Turn off
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
