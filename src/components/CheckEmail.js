"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { resendConfirmation } from "@/lib/auth-actions";
import { createBrowserSupabase } from "@/lib/supabase/browser";

/**
 * Waits for the sign-up link to be clicked. When it is opened in this browser, the session
 * cookie appears and this page moves on by itself.
 */
export default function CheckEmail({ email, next }) {
  const [state, action, pending] = useActionState(resendConfirmation, null);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return undefined;
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      window.location.replace(next || "/dashboard");
    };
    const check = async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session) go();
    };
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => session && go());
    const timer = window.setInterval(check, 3000);
    window.addEventListener("focus", check);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", check);
      sub?.subscription?.unsubscribe();
    };
  }, [next]);

  return (
    <div>
      <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
        <Mail className="h-6 w-6" aria-hidden />
      </span>
      <h1 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream">Check your email</h1>
      <p className="mt-3 text-base leading-7 text-cream-dim">
        We sent a confirmation link to{" "}
        {email ? <span className="font-semibold text-cream">{email}</span> : "your email"}. Open it to finish creating your account.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm text-cream-dim" role="status" aria-live="polite">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-gold" aria-hidden />
        Waiting for you to confirm. This page moves on by itself.
      </p>
      <p className="mt-5 text-sm leading-6 text-cream-dim">
        Opened the link on another device? <Link href={`/login?next=${encodeURIComponent(next || "/dashboard")}`} className="font-semibold text-gold">Log in here</Link> once it is confirmed.
      </p>
      <form action={action} className="mt-6 border-t border-line pt-5">
        <input type="hidden" name="email" value={email} />
        <input type="hidden" name="next" value={next} />
        <p className="text-sm text-cream-dim">No email after a minute? Check spam, or</p>
        <button
          type="submit"
          disabled={pending || !email}
          className="mt-2 inline-flex h-11 items-center justify-center rounded-lg border border-line px-5 text-sm font-semibold text-cream hover:border-gold/40 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send it again"}
        </button>
        {state?.error || state?.message ? (
          <p role={state.error ? "alert" : "status"} className={`mt-3 text-sm ${state.error ? "text-[#991b1b]" : "text-[#15803d]"}`}>
            {state.error || state.message}
          </p>
        ) : null}
      </form>
      <p className="mt-6 text-xs text-cream-dim">
        Wrong email? <Link href="/signup" className="font-semibold text-gold">Sign up again</Link>
      </p>
    </div>
  );
}
