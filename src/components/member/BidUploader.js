"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Loader2, Trash2, Upload } from "lucide-react";
import { createBrowserSupabase } from "@/lib/supabase/browser";

const TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
const MAX_FILE = 8 * 1024 * 1024;
const MAX_TOTAL = 20 * 1024 * 1024;

export default function BidUploader({ userId }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  function add(event) {
    const picked = Array.from(event.target.files || []);
    event.target.value = "";
    const next = [...files, ...picked].slice(0, 3);
    const bad = next.find((file) => !TYPES.includes(file.type));
    if (bad) return setError(`${bad.name}: use a PDF or a photo (JPEG, PNG, WebP).`);
    const big = next.find((file) => file.size > MAX_FILE);
    if (big) return setError(`${big.name} is over 8 MB. Export a smaller PDF or photograph the pages.`);
    if (next.reduce((sum, file) => sum + file.size, 0) > MAX_TOTAL) return setError("Keep all quotes under 20 MB in total.");
    setError("");
    setFiles(next);
  }

  async function compare() {
    if (files.length < 2) return setError("Add at least two quotes.");
    setError("");
    const supabase = createBrowserSupabase();
    if (!supabase) return setError("Accounts are not connected yet.");
    try {
      const uploaded = [];
      for (const [index, file] of files.entries()) {
        setBusy(`Uploading quote ${index + 1} of ${files.length}…`);
        const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
        const path = `${userId}/${crypto.randomUUID()}-${safe}`;
        const { error: uploadError } = await supabase.storage.from("bids").upload(path, file, { contentType: file.type });
        if (uploadError) throw new Error("Upload failed. Try again.");
        uploaded.push({ path, name: file.name, type: file.type });
      }
      setBusy("Reading and comparing the quotes… this can take up to two minutes.");
      const response = await fetch("/api/bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, files: uploaded }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The comparison did not finish.");
      setFiles([]);
      setTitle("");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="rounded-xl border border-line bg-ink-soft p-5 sm:p-6">
      <p className="font-display text-lg font-bold text-cream">Compare 2 or 3 quotes</p>
      <p className="mt-1 text-sm text-cream-dim">PDFs or photos of each page. One file per builder.</p>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Name this comparison, e.g. March bids"
        maxLength={120}
        className="mt-4 h-10 w-full rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
      />
      <ul className="mt-3 space-y-2">
        {files.map((file, index) => (
          <li key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2 text-sm">
            <FileText className="h-4 w-4 shrink-0 text-gold" aria-hidden />
            <span className="min-w-0 flex-1 truncate text-cream">Bid {index + 1}: {file.name}</span>
            <span className="text-xs text-cream-dim">{(file.size / 1024 / 1024).toFixed(1)} MB</span>
            <button type="button" onClick={() => setFiles(files.filter((_, i) => i !== index))} className="text-cream-dim hover:text-[#b91c1c]" aria-label={`Remove ${file.name}`}>
              <Trash2 className="h-4 w-4" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        {files.length < 3 ? (
          <label className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-cream hover:border-gold">
            <Upload className="h-4 w-4 text-gold" aria-hidden /> Add a quote
            <input type="file" accept="application/pdf,image/*" multiple onChange={add} className="sr-only" disabled={Boolean(busy)} />
          </label>
        ) : null}
        <button
          type="button"
          onClick={compare}
          disabled={Boolean(busy) || files.length < 2}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          Compare quotes
        </button>
      </div>
      {busy ? <p className="mt-3 text-sm text-cream-dim">{busy}</p> : null}
      {error ? <p className="mt-3 text-sm text-[#b91c1c]">{error}</p> : null}
      <p className="mt-4 text-xs leading-5 text-cream-dim">
        Quotes are stored privately in your account. The comparison explains differences; it does not tell you which builder to hire.
      </p>
    </div>
  );
}
