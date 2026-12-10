import Link from "next/link";
import Container from "@/components/Container";
import DrawsManager from "@/components/member/DrawsManager";
import Upsell from "@/components/member/Upsell";
import { card, Eyebrow } from "@/components/ui";
import { requireMember, stageProgress } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getDraws } from "@/lib/records";
import TypicalSchedule from "@/components/member/TypicalSchedule";
import { COST_SOURCES, NON_STAGE_COST, STAGE_COST } from "@/content/costs";
import { getProject } from "@/lib/project";

export const metadata = pageMeta({
  title: "Payments",
  description: "Track each payment to your builder against the stage it pays for.",
  path: "/payments",
});

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default async function PaymentsPage() {
  const { viewer, paid } = await requireMember("/payments");
  const [draws, stages] = paid ? await Promise.all([getDraws(viewer.user.id), stageProgress(viewer)]) : [[], []];
  const progress = Object.fromEntries(stages.map((s) => [s.slug, { done: s.done, total: s.total, title: s.title }]));
  const totals = draws.reduce(
    (sum, draw) => {
      const amount = Number(draw.amount_usd || 0);
      if (draw.status === "paid") sum.paid += amount;
      else sum.left += amount;
      return sum;
    },
    { paid: 0, left: 0 },
  );
  const linked = new Set(draws.map((draw) => draw.stage_slug).filter(Boolean));
  const stageList = stages.filter((s) => s.included || linked.has(s.slug)).map(({ slug, id, title }) => ({ slug, id, title }));
  const { project } = await getProject(viewer.user.id);
  const typicalRows = [
    { slug: "fees", title: NON_STAGE_COST[0].title, share: NON_STAGE_COST[0].share },
    ...stageList.map((stage) => ({ slug: stage.slug, title: stage.title, share: STAGE_COST[stage.slug]?.share ?? 0 })),
    { slug: "other", title: NON_STAGE_COST[1].title, share: NON_STAGE_COST[1].share },
  ];
  const isReno = project?.construction_type === "major_renovation" || project?.construction_type === "production";
  const schedule = isReno ? null : (
    <TypicalSchedule
      rows={typicalRows}
      initialTotal={project?.budget_usd || null}
      canAdd={draws.length === 0}
      sources={COST_SOURCES.slice(0, 1)}
    />
  );

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Payments</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Add each payment (draw) from your contract and link it to the stage it pays for. We warn you when
        checks in that stage are still open, so you never pay ahead of the work.{" "}
        <Link href="/lien-waivers" className="font-semibold text-gold">Which lien waiver to get, and your state&apos;s rules</Link>
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="Never pay ahead of the work" text="Track every payment to your builder against its stage, with a warning when checks are still open. Included in every paid plan." />
        ) : (
          <>
            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <div className={`${card} p-5`}>
                <p className="text-sm text-cream-dim">Paid so far</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{usd(totals.paid)}</p>
              </div>
              <div className={`${card} p-5`}>
                <p className="text-sm text-cream-dim">Still to pay</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{usd(totals.left)}</p>
              </div>
            </div>
            {!schedule ? (
              <p className={`${card} mb-6 p-5 text-sm text-cream-dim`}>
                {project?.construction_type === "production"
                  ? "Buying from a builder, you usually pay an earnest-money deposit, upgrade deposits and the rest at closing. Add each one here with what it is for, and keep the receipts."
                  : "Renovation payments rarely follow the new-home stage split. Tie each payment to finished work you can see: demolition done, rough-ins inspected, cabinets set. Hold back 5 to 10 percent until the final punch list is done."}
              </p>
            ) : draws.length === 0 ? (
              <div className={`${card} mb-6 p-5`}>
                <p className="font-display text-lg font-bold text-cream">Not sure what a payment schedule looks like?</p>
                <p className="mt-1 text-sm text-cream-dim">
                  Builders are usually paid in stages (draws). Here is how a typical new home&apos;s cost splits across the
                  stages. Compare it with your contract, or add it and edit the amounts.
                </p>
                <div className="mt-4">{schedule}</div>
              </div>
            ) : (
              <details className={`${card} mb-6 p-5`}>
                <summary className="cursor-pointer text-sm font-semibold text-gold">Compare with a typical payment schedule</summary>
                <div className="mt-4">{schedule}</div>
              </details>
            )}
            <DrawsManager draws={draws} stages={stageList} progress={progress} />
          </>
        )}
      </div>
    </Container>
  );
}
