"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Link2, X } from "lucide-react";

export default function ShareLinks({ shares }) {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");
  const origin = typeof window === "undefined" ? "" : window.location.origin;

  async function call(method, body) {
    const response = await fetch("/api/shares", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    if (!response?.ok) {
      setError((await response?.json().catch(() => ({})))?.error || "Could not update the link.");
      return false;
    }
    setError("");
    router.refresh();
    return true;
  }

  async function copy(token) {
    await navigator.clipboard?.writeText(`${origin}/r/${token}`).catch(() => null);
    setCopied(token);
    setTimeout(() => setCopied(""), 2000);
  }

  return (
    <section className="no-print mt-6 rounded-xl border border-line bg-ink-soft p-5">
      <p className="flex items-center gap-2 font-semibold text-cream">
        <Link2 className="h-4 w-4 text-gold" aria-hidden /> Share a read-only link
      </p>
      <p className="mt-1 text-sm text-cream-dim">
        Anyone with the link can view this report (not edit it), for example your inspector, lender or partner. Turn a link off any time.
      </p>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          if (await call("POST", { label })) setLabel("");
        }}
        className="mt-3 flex flex-col gap-2 sm:flex-row"
      >
        <input
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          placeholder="Who is it for? e.g. Inspector, Mike"
          maxLength={80}
          className="h-10 flex-1 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
        />
        <button type="submit" className="inline-flex h-10 items-center justify-center rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright">
          Create link
        </button>
      </form>
      {error ? <p className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
      {shares.length ? (
        <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
          {shares.map((share) => (
            <li key={share.token} className="flex flex-wrap items-center gap-3 px-3 py-2 text-sm">
              <span className="min-w-0 flex-1 truncate text-cream">{share.label || "Shared link"}</span>
              <a href={`/r/${share.token}`} target="_blank" rel="noreferrer" className="text-xs font-semibold text-gold">
                Open
              </a>
              <button type="button" onClick={() => copy(share.token)} className="inline-flex items-center gap-1 text-xs font-semibold text-gold">
                {copied === share.token ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                {copied === share.token ? "Copied" : "Copy link"}
              </button>
              <button type="button" onClick={() => call("PATCH", { token: share.token })} className="inline-flex items-center gap-1 text-xs text-cream-dim hover:text-[#b91c1c]">
                <X className="h-3.5 w-3.5" aria-hidden /> Turn off
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
