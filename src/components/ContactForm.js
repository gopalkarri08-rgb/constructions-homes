"use client";

import { useState } from "react";

const TOPICS = ["Question", "Billing or refund", "Account", "Report a problem", "Delete my account", "Privacy request", "Arbitration opt-out", "Partnership", "Other"];
const field = "mt-1 block w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-base text-cream focus:border-gold focus:outline-none";

export default function ContactForm({ defaultEmail = "", defaultName = "", defaultTopic = "Question" }) {
  const [state, setState] = useState({ status: "idle", message: "" });

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState({ status: "sending", message: "" });
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    }).catch(() => null);
    const data = response ? await response.json().catch(() => ({})) : {};
    if (!response?.ok) {
      setState({ status: "error", message: data.error || "Could not send. Check your connection and try again." });
      return;
    }
    event.currentTarget?.reset?.();
    setState({ status: "sent", message: "Sent. We reply by email, usually within one business day." });
  }

  if (state.status === "sent") {
    return <p role="status" className="rounded-lg border border-[#15803d]/30 bg-[#15803d]/5 px-4 py-3 text-cream">{state.message}</p>;
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-cream">
          Your name
          <input name="name" defaultValue={defaultName} autoComplete="name" maxLength={100} className={field} />
        </label>
        <label className="text-sm text-cream">
          Email for our reply
          <input name="email" type="email" required defaultValue={defaultEmail} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-sm text-cream">
        Topic
        <select name="topic" defaultValue={defaultTopic} className={field}>
          {TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm text-cream">
        Message
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={field} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state.status === "error" ? <p role="alert" className="text-sm text-[#b91c1c]">{state.message}</p> : null}
      <button
        type="submit"
        disabled={state.status === "sending"}
        className="inline-flex h-12 items-center justify-center rounded-lg bg-gold px-6 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60"
      >
        {state.status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
