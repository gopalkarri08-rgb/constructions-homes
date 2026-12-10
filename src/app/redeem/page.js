import { redirect } from "next/navigation";
import Container from "@/components/Container";
import RedeemForm from "@/components/RedeemForm";
import { publicStages } from "@/data/stages-public";
import { isFreeStage } from "@/lib/access";
import { requireCurrentTerms } from "@/lib/terms-gate";
import { getViewer } from "@/lib/session";
import { pageMeta } from "@/lib/meta";

export const metadata = {
  ...pageMeta({ title: "Redeem a gift code", description: "Open your plan with a code from your lender, realtor or inspector.", path: "/redeem" }),
  robots: { index: false, follow: false },
};

export default async function RedeemPage({ searchParams }) {
  const params = await searchParams;
  const code = String(params.code || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
  const next = `/redeem${code ? `?code=${code}` : ""}`;
  const viewer = await getViewer();
  if (!viewer.user) redirect(`/signup?next=${encodeURIComponent(next)}`);
  requireCurrentTerms(viewer, next);
  const stages = publicStages.filter((s) => !isFreeStage(s.slug)).map(({ slug, title }) => ({ slug, title }));

  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-lg rounded-2xl border border-line bg-ink-soft px-5 py-7 shadow-sm sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Gift code</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream">Redeem your code</h1>
        <p className="mt-3 text-base leading-7 text-cream-dim">
          Got a code from your lender, realtor or inspector? Enter it to open your plan. No card needed.
        </p>
        <div className="mt-6">
          <RedeemForm initialCode={code} stages={stages} />
        </div>
      </div>
    </Container>
  );
}
