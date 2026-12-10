"use client";

import { useState } from "react";
import { track } from "@/components/Tracker";

/** Starts a Dodo hosted checkout and sends the browser there. */
export default function DodoPayButton({ plan, stageSlug, code, label }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onClick() {
    setPending(true);
    setError("");
    track("pay_click");
    const response = await fetch("/api/dodo/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan, stageSlug, code }),
    }).catch(() => null);
    const data = response ? await response.json().catch(() => ({})) : {};
    if (!response?.ok || !data.url) {
      setError(data.error || "Payment could not start. Check your connection and try again.");
      setPending(false);
      return;
    }
    window.location.href = data.url;
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-gold px-6 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Opening secure checkout…" : label}
      </button>
      {error ? <p role="alert" className="mt-3 text-sm text-[#b91c1c]">{error}</p> : null}
    </div>
  );
}
