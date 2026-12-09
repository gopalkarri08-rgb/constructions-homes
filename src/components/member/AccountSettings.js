"use client";

import { useActionState, useState } from "react";
import { changeEmail, changePassword, deleteAccount } from "@/lib/auth-actions";

const field = "mt-1 block w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-base text-cream focus:border-gold focus:outline-none";
const button = "inline-flex h-11 items-center justify-center rounded-lg border border-line px-5 text-sm font-semibold text-cream hover:border-gold/40 disabled:opacity-60";

function Result({ state }) {
  if (!state?.error && !state?.message) return null;
  return (
    <p role={state.error ? "alert" : "status"} className={`mt-3 text-sm ${state.error ? "text-[#b91c1c]" : "text-[#15803d]"}`}>
      {state.error || state.message}
    </p>
  );
}

/** Password, email and account deletion on the Account page. */
export default function AccountSettings({ email, hasPassword }) {
  const [pwState, pwAction, pwPending] = useActionState(changePassword, null);
  const [emailState, emailAction, emailPending] = useActionState(changeEmail, null);
  const [delState, delAction, delPending] = useActionState(deleteAccount, null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="space-y-4">
      <details className="rounded-2xl border border-line bg-ink-soft px-4 py-4 sm:px-5">
        <summary className="cursor-pointer font-semibold text-cream">{hasPassword ? "Change password" : "Set a password"}</summary>
        <form action={pwAction} className="mt-4 max-w-md space-y-3">
          {hasPassword ? (
            <label className="block text-sm text-cream">
              Current password
              <input name="current" type="password" autoComplete="current-password" required className={field} />
            </label>
          ) : (
            <p className="text-sm text-cream-dim">You sign in with Google. A password lets you log in with your email too.</p>
          )}
          <label className="block text-sm text-cream">
            New password
            <input name="password" type="password" autoComplete="new-password" minLength={8} required className={field} />
          </label>
          <label className="block text-sm text-cream">
            New password again
            <input name="confirm" type="password" autoComplete="new-password" minLength={8} required className={field} />
          </label>
          <button type="submit" disabled={pwPending} className={button}>{pwPending ? "Saving…" : "Save password"}</button>
          <Result state={pwState} />
        </form>
      </details>

      <details className="rounded-2xl border border-line bg-ink-soft px-4 py-4 sm:px-5">
        <summary className="cursor-pointer font-semibold text-cream">Change email</summary>
        <form action={emailAction} className="mt-4 max-w-md space-y-3">
          <p className="text-sm text-cream-dim">Now: {email}. We send a link to the new address; the change applies once you click it.</p>
          <label className="block text-sm text-cream">
            New email
            <input name="email" type="email" autoComplete="email" required className={field} />
          </label>
          <button type="submit" disabled={emailPending} className={button}>{emailPending ? "Sending…" : "Send confirmation link"}</button>
          <Result state={emailState} />
        </form>
      </details>

      <details className="rounded-2xl border border-[#b91c1c]/25 bg-ink-soft px-4 py-4 sm:px-5">
        <summary className="cursor-pointer font-semibold text-[#b91c1c]">Delete account</summary>
        <div className="mt-4 max-w-md space-y-3 text-sm text-cream">
          <p>
            This permanently deletes your account, your house details, checks, photos, payments, change orders and every other
            record. It cannot be undone. Any plan you bought ends with it; to ask for a refund first, use the Contact page.
          </p>
          {confirmDelete ? (
            <form action={delAction} className="space-y-3">
              <label className="block text-sm text-cream">
                Type DELETE to confirm
                <input name="confirm" autoComplete="off" required className={field} />
              </label>
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={delPending} className="inline-flex h-11 items-center justify-center rounded-lg bg-[#b91c1c] px-5 text-sm font-semibold text-white disabled:opacity-60">
                  {delPending ? "Deleting…" : "Delete my account forever"}
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className={button}>Cancel</button>
              </div>
              <Result state={delState} />
            </form>
          ) : (
            <button type="button" onClick={() => setConfirmDelete(true)} className={button}>I want to delete my account</button>
          )}
        </div>
      </details>
    </div>
  );
}
