"use client";

import { AI_DISCLAIMER } from "@/lib/disclaimer";
import { askConfirm } from "@/lib/confirm-dialog";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Loader2, ScanSearch, Sparkles, Trash2 } from "lucide-react";
import Markdown from "@/components/Markdown";

const MAX_EDGE = 1600;

/** Shrink a phone photo to at most 1600px on its long edge, as JPEG. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
  return blob ? new File([blob], "photo.jpg", { type: "image/jpeg" }) : file;
}

function when(value) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function SecondOpinion({ photoId }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/photos/second-opinion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: photoId }),
    }).catch(() => null);
    const data = response ? await response.json().catch(() => ({})) : {};
    setBusy(false);
    if (!response?.ok) {
      setError(data.error || "Could not get a second opinion. Try again.");
      return;
    }
    router.refresh();
  }
  return (
    <div className="no-print">
      <button
        type="button"
        onClick={run}
        disabled={busy}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-semibold text-cream hover:border-gold disabled:opacity-60"
      >
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <ScanSearch className="h-3.5 w-3.5 text-gold" aria-hidden />}
        {busy ? "Looking closely… (up to a minute)" : "Get a detailed second opinion"}
      </button>
      {error ? <p className="mt-1.5 text-xs text-[#b91c1c]">{error}</p> : null}
    </div>
  );
}

export const WALLS = [
  ["north", "North wall"],
  ["east", "East wall"],
  ["south", "South wall"],
  ["west", "West wall"],
  ["ceiling", "Ceiling"],
  ["floor", "Floor"],
  ["exterior", "Exterior"],
];
const WALL_LABEL = Object.fromEntries(WALLS);
const ROOMS = ["Kitchen", "Living room", "Dining room", "Primary bedroom", "Primary bath", "Bedroom 2", "Bedroom 3", "Hall bath", "Laundry", "Garage", "Basement", "Attic", "Mechanical room", "Stairs", "Hallway", "Office"];

export function PhotoCard({ photo, onDelete, deleting }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-ink-soft">
      {photo.url ? (
        <a href={photo.url} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.url} alt={photo.caption || "Site photo"} className="max-h-72 w-full bg-panel object-contain" />
        </a>
      ) : null}
      <figcaption className="space-y-2 p-3">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs text-cream-dim">
            {when(photo.created_at)}
            {photo.room || photo.wall ? ` · ${[photo.room, WALL_LABEL[photo.wall]].filter(Boolean).join(", ")}` : ""}
            {photo.caption ? ` · ${photo.caption}` : ""}
          </p>
          {onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(photo.id)}
              disabled={deleting}
              className="no-print inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-cream-dim hover:bg-panel hover:text-[#b91c1c] disabled:opacity-50"
              aria-label="Delete photo"
            >
              <Trash2 className="h-4 w-4" aria-hidden />
            </button>
          ) : null}
        </div>
        {photo.ai_status === "done" ? (
          <div className="rounded-md bg-gold/5 p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-gold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> AI review
            </p>
            <Markdown text={photo.ai_comment} className="mt-1.5 [&>*:first-child]:mt-0" />
            <p className="mt-2 text-[0.7rem] leading-4 text-cream-dim">{AI_DISCLAIMER}</p>
          </div>
        ) : null}
        {photo.ai_second_opinion ? (
          <div className="rounded-md border border-[#1d4ed8]/20 bg-[#1d4ed8]/5 p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8]">
              <ScanSearch className="h-3.5 w-3.5" aria-hidden /> Detailed second opinion
            </p>
            <Markdown text={photo.ai_second_opinion} className="mt-1.5 [&>*:first-child]:mt-0" />
          </div>
        ) : photo.ai_status === "done" && onDelete ? (
          <SecondOpinion photoId={photo.id} />
        ) : null}
        {photo.ai_status === "done" ? null : photo.ai_status === "off" ? (
          <p className="text-xs text-cream-dim">Saved. AI review will be available soon.</p>
        ) : photo.ai_status === "error" ? (
          <p className="text-xs text-[#b91c1c]">The review did not finish. Delete and upload again to retry.</p>
        ) : (
          <p className="text-xs text-cream-dim">Reviewing…</p>
        )}
      </figcaption>
    </figure>
  );
}

export default function ItemPhotos({ stageSlug, subStageSlug = null, itemSlug = null, photos = [], allowed, label = "Photos" }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [caption, setCaption] = useState("");
  const [room, setRoom] = useState("");
  const [wall, setWall] = useState("");
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function onPick(event) {
    const original = event.target.files?.[0];
    event.target.value = "";
    if (!original) return;
    setError("");
    setBusy(true);
    try {
      const file = await shrink(original);
      const form = new FormData();
      form.set("file", file);
      form.set("stageSlug", stageSlug);
      if (subStageSlug) form.set("subStageSlug", subStageSlug);
      if (itemSlug) form.set("itemSlug", itemSlug);
      if (caption.trim()) form.set("caption", caption.trim());
      if (room.trim()) form.set("room", room.trim());
      if (wall) form.set("wall", wall);
      const response = await fetch("/api/photos", { method: "POST", body: form });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Upload failed. Try again.");
        return;
      }
      setCaption("");
      router.refresh();
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(id) {
    if (!(await askConfirm("Delete this photo and its review?"))) return;
    setDeleting(true);
    await fetch(`/api/photos?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => null);
    setDeleting(false);
    router.refresh();
  }

  return (
    <div>
      <p className="flex items-center gap-2 text-sm font-semibold text-cream">
        <Camera className="h-4 w-4 text-gold" aria-hidden /> {label}
        {photos.length ? <span className="font-normal text-cream-dim">({photos.length})</span> : null}
      </p>
      {allowed ? (
        <div className="no-print mt-2 grid grid-cols-2 gap-2 sm:grid-cols-[1fr_9rem_1.4fr_auto]">
          <input
            value={room}
            onChange={(event) => setRoom(event.target.value)}
            placeholder="Room"
            list="photo-rooms"
            maxLength={60}
            aria-label="Room"
            className="h-10 min-w-0 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
          />
          <datalist id="photo-rooms">
            {ROOMS.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
          <select
            value={wall}
            onChange={(event) => setWall(event.target.value)}
            aria-label="Wall"
            className="h-10 min-w-0 rounded-lg border border-line bg-ink-soft px-2 text-sm text-cream outline-none focus:border-gold"
          >
            <option value="">Wall…</option>
            {WALLS.map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
          <input
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Optional note, e.g. behind the tub"
            maxLength={300}
            className="col-span-2 h-10 min-w-0 rounded-lg sm:col-span-1 border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gold px-4 sm:col-span-1 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Camera className="h-4 w-4" aria-hidden />}
            {busy ? "Uploading and reviewing…" : "Add photo for review"}
          </button>
          <input ref={inputRef} type="file" accept="image/*" capture="environment" className="sr-only" onChange={onPick} />
        </div>
      ) : (
        <p className="mt-1 text-sm text-cream-dim">
          Photo review comes with a paid plan. <a href="/pricing" className="font-semibold text-gold">See plans</a>
        </p>
      )}
      {error ? <p className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
      {photos.length ? (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} onDelete={onDelete} deleting={deleting} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
