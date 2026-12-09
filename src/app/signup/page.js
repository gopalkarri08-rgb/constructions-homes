import { redirect } from "next/navigation";
import Container from "@/components/Container";
import { SignupForm } from "@/components/AuthForms";
import { pageMeta } from "@/lib/meta";
import { safeNext } from "@/lib/safe-next";
import { getViewer } from "@/lib/session";
import { googleSignInEnabled } from "@/lib/auth-providers";
import { LEGAL } from "@/lib/legal";

export const metadata = pageMeta({
  title: "Sign up",
  description:
    "Create a Constructions.homes account with your name, location, and email. Membership opens the stage guidance.",
  path: "/signup",
});

export default async function SignupPage({ searchParams }) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const viewer = await getViewer();
  if (viewer.user) redirect(next);

  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-ink-soft px-5 py-6 shadow-sm sm:px-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Free account</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">
          Create your free account
        </h1>
        <p className="mt-4 text-base leading-7 text-cream-dim">
          Open the full Framing stage free and track your progress. No card needed.
          We use your details only to personalize the guide and never sell them.
        </p>
        {viewer.configured ? null : (
          <p className="mt-6 rounded-lg border border-gold/30 bg-ink-soft px-4 py-3 text-sm leading-relaxed text-cream-dim">
            Accounts are not connected yet. Add the Supabase URL and anon key before
            creating one.
          </p>
        )}
        <div className="mt-8">
          <SignupForm nextPath={next} google={await googleSignInEnabled()} termsVersion={LEGAL.version} />
        </div>
      </div>
    </Container>
  );
}
