import { redirect } from "next/navigation";
import AcceptTermsForm from "@/components/AcceptTermsForm";
import Container from "@/components/Container";
import { LEGAL } from "@/lib/legal";
import { safeNext } from "@/lib/safe-next";
import { getViewer } from "@/lib/session";

export const metadata = { title: "Agree to the Terms", robots: { index: false, follow: false } };

/** Shown once to accounts that have not yet agreed to the current Terms (Google sign-ups, or after an update). */
export default async function AcceptTermsPage({ searchParams }) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const viewer = await getViewer();
  if (!viewer.user) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (viewer.profile?.terms_version === LEGAL.version) redirect(next);
  const updated = Boolean(viewer.profile?.terms_version);

  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-lg rounded-2xl border border-line bg-ink-soft px-5 py-7 shadow-sm sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">One step before you continue</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream">
          {updated ? "We updated our Terms" : "Please agree to our Terms"}
        </h1>
        <p className="mt-4 text-base leading-7 text-cream-dim">
          {updated
            ? `Our Terms of Service and Privacy Policy changed on ${LEGAL.effective}. Please read them and agree to keep using your account.`
            : "Before you use your account, please read and agree to our Terms of Service and Privacy Policy."}{" "}
          In short: the guide is general information, not professional advice or an inspection; you stay responsible for decisions about your project;
          and disputes go to individual arbitration unless you opt out within 30 days.
        </p>
        <div className="mt-6">
          <AcceptTermsForm next={next} />
        </div>
      </div>
    </Container>
  );
}
