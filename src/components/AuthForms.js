"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import {
  requestPasswordReset,
  signIn,
  signUp,
  updatePassword,
} from "@/lib/auth-actions";
import { createBrowserSupabase } from "@/lib/supabase/browser";

const fieldClass =
  "mt-2 h-12 w-full rounded-lg border border-line bg-ink px-3.5 text-base text-cream outline-none placeholder:text-[#8a96a3] focus:border-gold/70";

function Notice({ state }) {
  if (!state?.error && !state?.message) return null;
  return (
    <p
      role={state.error ? "alert" : "status"}
      className={`text-sm leading-relaxed ${state.error ? "text-[#991b1b]" : "text-cream-dim"}`}
    >
      {state.error || state.message}
    </p>
  );
}

function GoogleButton({ nextPath, termsVersion = null, disabled = false }) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  // Coming back with the browser's Back button restores the page from cache; clear the spinner then.
  useEffect(() => {
    const reset = (event) => event.persisted && setPending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function onClick() {
    setMessage("");
    setPending(true);
    const supabase = createBrowserSupabase();
    if (!supabase) {
      setPending(false);
      setMessage("Accounts are not configured yet.");
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath || "/dashboard")}${termsVersion ? `&terms=${encodeURIComponent(termsVersion)}` : ""}`,
      },
    });

    if (!error) return; // The browser is now going to Google; keep the spinner until it leaves.
    setPending(false);
    if (/provider|not enabled|unsupported/i.test(error.message || "")) {
      setMessage("Google sign-in is not turned on yet. Use email and password for now.");
      return;
    }
    setMessage("Google sign-in could not start. Use email and password.");
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={pending || disabled}
        aria-busy={pending}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-line text-sm text-cream hover:border-gold/40 disabled:opacity-70"
      >
        {pending ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/30 border-t-gold" aria-hidden />
            Opening Google…
          </>
        ) : (
          <>
            <svg viewBox="0 0 48 48" aria-hidden="true" className="h-[18px] w-[18px]"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Continue with Google
          </>
        )}
      </button>
      {message ? (
        <p role="alert" className="mt-3 text-sm leading-relaxed text-[#991b1b]">
          {message}
        </p>
      ) : null}
    </div>
  );
}

/** Required agreement, ticked before either way of signing up. */
export function TermsCheckbox({ checked, onChange }) {
  return (
    <label className="flex items-start gap-3 rounded-lg border border-line bg-ink px-3.5 py-3 text-sm leading-6 text-cream">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-gold"
      />
      <span>
        I am 18 or older and agree to the{" "}
        <Link href="/terms" target="_blank" className="font-semibold text-gold underline underline-offset-2">Terms of Service</Link>{" "}
        (including the arbitration agreement and class action waiver in section 15) and the{" "}
        <Link href="/privacy" target="_blank" className="font-semibold text-gold underline underline-offset-2">Privacy Policy</Link>.
      </span>
    </label>
  );
}

export function LoginForm({ nextPath, google = false }) {
  const [state, action, pending] = useActionState(signIn, null);

  return (
    <div className="space-y-5">
      {google ? (
        <>
          <GoogleButton nextPath={nextPath} />
          <p className="text-center text-xs uppercase tracking-[0.16em] text-cream-dim">or email</p>
        </>
      ) : null}
      <form action={action} className="space-y-4">
        <input type="hidden" name="next" value={nextPath} />
        <div>
          <label htmlFor="email" className="text-sm text-cream">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm text-cream">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={fieldClass}
          />
        </div>
        <Notice state={state} />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-cream text-sm font-medium text-ink hover:bg-gold-bright disabled:opacity-60"
        >
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="text-sm text-cream-dim">
        <Link href="/forgot-password" className="text-gold underline decoration-gold/40 underline-offset-4">
          Forgot password
        </Link>
        <span className="mx-2">·</span>
        <Link href={`/signup?next=${encodeURIComponent(nextPath)}`} className="hover:text-cream">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export function SignupForm({ nextPath, google = false, termsVersion }) {
  const [state, action, pending] = useActionState(signUp, null);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="space-y-5">
      <TermsCheckbox checked={accepted} onChange={setAccepted} />
      {google ? (
        <>
          <GoogleButton nextPath={nextPath} termsVersion={termsVersion} disabled={!accepted} />
          {!accepted ? <p className="-mt-3 text-xs text-cream-dim">Tick the box above to continue with Google.</p> : null}
          <p className="text-center text-xs uppercase tracking-[0.16em] text-cream-dim">or email</p>
        </>
      ) : null}
      <form action={action} className="space-y-4">
        <input type="hidden" name="accept" value={accepted ? "yes" : ""} />
        <input type="hidden" name="next" value={nextPath} />
        <div>
          <label htmlFor="name" className="text-sm text-cream">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="location" className="text-sm text-cream">
            Location <span className="text-cream-dim">(optional)</span>
          </label>
          <input
            id="location"
            name="location"
            autoComplete="address-level2"
            placeholder="e.g. Austin, TX"
            className={fieldClass}
          />
          <p className="mt-2 text-sm text-cream-dim">City, or the area where the house will stand. You can add it later.</p>
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-cream">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm text-cream">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            className={fieldClass}
          />
        </div>
        <Notice state={state} />
        <button
          type="submit"
          disabled={pending || !accepted}
          className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-cream text-sm font-medium text-ink hover:bg-gold-bright disabled:opacity-60"
        >
          {pending ? "Creating account…" : "Sign up"}
        </button>
        {!accepted ? <p className="text-xs text-cream-dim">Tick the agreement box at the top to sign up.</p> : null}
      </form>
      <p className="text-sm text-cream-dim">
        Already have an account?{" "}
        <Link href={`/login?next=${encodeURIComponent(nextPath)}`} className="text-cream hover:text-gold">
          Log in
        </Link>
      </p>
    </div>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, null);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="email" className="text-sm text-cream">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
      </div>
      <Notice state={state} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-cream text-sm font-medium text-ink hover:bg-gold-bright disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}

export function ResetForm() {
  const [state, action, pending] = useActionState(updatePassword, null);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="password" className="text-sm text-cream">
          New password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="confirm" className="text-sm text-cream">
          Confirm password
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className={fieldClass}
        />
      </div>
      <Notice state={state} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-cream text-sm font-medium text-ink hover:bg-gold-bright disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save password"}
      </button>
    </form>
  );
}
