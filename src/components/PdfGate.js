"use client";

import { useState } from "react";
import { Download } from "lucide-react";

const REMEMBER = "lead:before-you-sign-pdf";

/** Email-for-PDF. Signed-in users and returning visitors print straight away. */
export default function PdfGate({ signedIn, className = "" }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  function known() {
    try {
      return Boolean(localStorage.getItem(REMEMBER));
    } catch {
      return false;
    }
  }

  function onClick() {
    if (signedIn || known()) {
      window.print();
      return;
    }
    setOpen(true);
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    const website = new FormData(event.currentTarget).get("website");
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website, source: "before-you-sign-pdf" }),
    }).catch(() => null);
    setPending(false);
    if (response && !response.ok) {
      const data = await response.json().catch(() => ({}));
      setError(data.error || "Something went wrong. Try again.");
      return;
    }
    try {
      localStorage.setItem(REMEMBER, "1");
    } catch {}
    setOpen(false);
    setTimeout(() => window.print(), 50);
  }

  return (
    <div className="no-print">
      <button type="button" onClick={onClick} className={className}>
        <Download className="h-4 w-4" aria-hidden />
        Download the PDF
      </button>
      {open ? (
        <form onSubmit={onSubmit} className="mt-4 max-w-md rounded-xl border border-line bg-ink-soft p-5 shadow-lg">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <label htmlFor="pdf-email" className="text-sm font-semibold text-cream">
            Enter your email to download the PDF
          </label>
          <p className="mt-1 text-sm text-cream-dim">
            The download starts straight away. We will send a few follow-up emails with building tips; unsubscribe any time. See our{" "}
            <a href="/privacy" className="text-gold underline-offset-2 hover:underline">Privacy Policy</a>.
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              id="pdf-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="h-11 flex-1 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60"
            >
              {pending ? "One moment…" : "Get the PDF"}
            </button>
          </div>
          {error ? <p className="mt-2 text-sm text-[#b91c1c]">{error}</p> : null}
          <p className="mt-3 text-xs text-cream-dim">No spam. We never sell your email.</p>
        </form>
      ) : null}
    </div>
  );
}
