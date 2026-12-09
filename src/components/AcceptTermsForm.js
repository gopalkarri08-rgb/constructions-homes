"use client";

import { useActionState, useState } from "react";
import { TermsCheckbox } from "@/components/AuthForms";
import { acceptTerms } from "@/lib/auth-actions";

export default function AcceptTermsForm({ next }) {
  const [state, action, pending] = useActionState(acceptTerms, null);
  const [accepted, setAccepted] = useState(false);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="accept" value={accepted ? "yes" : ""} />
      <TermsCheckbox checked={accepted} onChange={setAccepted} />
      {state?.error ? <p role="alert" className="text-sm text-[#b91c1c]">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending || !accepted}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-gold px-6 text-sm font-semibold text-white hover:bg-gold-bright disabled:opacity-60"
      >
        {pending ? "Saving…" : "Agree and continue"}
      </button>
    </form>
  );
}
