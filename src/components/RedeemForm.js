"use client";

import Link from "next/link";
import { useActionState } from "react";
import { redeemGift } from "@/lib/growth-actions";

export default function RedeemForm({ initialCode = "", stages }) {
  const [state, action, pending] = useActionState(redeemGift, null);

  if (state?.ok) {
    return (
      <div className="space-y-4">
        <p role="status" className="rounded-lg border border-[#15803d]/30 bg-[#15803d]/5 px-4 py-3 text-sm text-cream">
          Done. Your {state.plan === "full_pass" ? "All stages plan" : "stage"} is open.
        </p>
        <Link href="/dashboard" className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-gold px-6 text-sm font-semibold text-white">
          Go to my project
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-medium text-cream">
        Code
        <input
          key={state?.code ?? initialCode}
          name="code"
          required
          defaultValue={state?.code ?? initialCode}
          autoCapitalize="characters"
          autoComplete="off"
          className="mt-1.5 block h-12 w-full rounded-lg border border-line bg-panel px-3 text-base uppercase tracking-wider text-cream"
        />
      </label>
      {state?.needsStage ? (
        <fieldset>
          <legend className="text-sm font-medium text-cream">This code opens one stage. Which one?</legend>
          <div className="mt-2 space-y-2">
            {stages.map((s, i) => (
              <label key={s.slug} className="flex cursor-pointer items-center gap-3 rounded-lg border border-line px-4 py-3 text-cream has-[:checked]:border-gold">
                <input type="radio" name="stage" value={s.slug} defaultChecked={i === 0} className="accent-gold" />
                {s.title}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      {state?.error && !state.needsStage ? (
        <p role="alert" className="text-sm text-[#b91c1c]">{state.error}</p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-gold px-6 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60"
      >
        {pending ? "Checking…" : state?.needsStage ? "Open this stage" : "Redeem"}
      </button>
    </form>
  );
}
