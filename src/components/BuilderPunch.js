"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Check } from "lucide-react";

function Row({ token, item }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(form) {
    setBusy(true);
    setError("");
    form.set("token", token);
    form.set("itemId", item.id);
    const response = await fetch("/api/punch/builder", { method: "POST", body: form }).catch(() => null);
    const data = response ? await response.json().catch(() => ({})) : {};
    setBusy(false);
    if (!response?.ok) return setError(data.error || "Could not save. Check your connection.");
    setOpen(false);
    router.refresh();
  }

  const done = item.status !== "open";
  return (
    <li className="rounded-xl border border-line bg-ink-soft p-4">
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className={`font-semibold ${done ? "text-cream-dim line-through" : "text-cream"}`}>{item.title}</p>
          <p className="text-sm text-cream-dim">{[item.location, item.stage_title].filter(Boolean).join(" · ")}</p>
          {item.owner_note ? <p className="mt-1 text-sm text-cream">Owner: {item.owner_note}</p> : null}
        </div>
        <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-cream-dim">
          {item.status === "open" ? "Open" : item.status === "fixed" ? "Marked fixed" : "Confirmed by owner"}
        </span>
      </div>
      {item.photo_url ? <img src={item.photo_url} alt={`Owner's photo of ${item.title}`} className="mt-3 h-32 w-44 rounded-lg object-cover" /> : null}
      {item.builder_note ? <p className="mt-2 text-sm text-cream">Your note: {item.builder_note}</p> : null}
      {item.status === "open" && !open ? (
        <button type="button" onClick={() => setOpen(true)} className="mt-3 inline-flex h-11 items-center gap-2 rounded-lg bg-[#15803d] px-4 text-sm font-semibold text-white">
          <Check className="h-4 w-4" aria-hidden /> Mark fixed
        </button>
      ) : null}
      {item.status === "fixed" ? (
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            const form = new FormData();
            form.set("undo", "1");
            send(form);
          }}
          className="mt-3 text-sm text-cream-dim underline"
        >
          Undo
        </button>
      ) : null}
      {open ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(new FormData(e.currentTarget));
          }}
          className="mt-3 space-y-3"
        >
          <label className="block text-sm text-cream-dim">
            What was done (optional)
            <input name="note" maxLength={1000} className="mt-1 block h-11 w-full rounded-lg border border-line bg-panel px-3 text-base text-cream" />
          </label>
          <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 text-sm text-cream">
            <Camera className="h-4 w-4" aria-hidden /> Add a photo of the fix
            <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" capture="environment" className="sr-only" />
          </label>
          {error ? <p role="alert" className="text-sm text-[#b91c1c]">{error}</p> : null}
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className="inline-flex h-11 items-center rounded-lg bg-[#15803d] px-4 text-sm font-semibold text-white disabled:opacity-60">
              {busy ? "Saving…" : "Save as fixed"}
            </button>
            <button type="button" onClick={() => setOpen(false)} className="h-11 rounded-lg px-3 text-sm text-cream-dim">Cancel</button>
          </div>
        </form>
      ) : null}
    </li>
  );
}

export default function BuilderPunch({ token, items }) {
  if (!items.length) return <p className="text-cream-dim">Nothing on the list right now.</p>;
  const order = { open: 0, fixed: 1, verified: 2 };
  const sorted = [...items].sort((a, b) => order[a.status] - order[b.status]);
  return <ul className="space-y-3">{sorted.map((item) => <Row key={item.id} token={token} item={item} />)}</ul>;
}
