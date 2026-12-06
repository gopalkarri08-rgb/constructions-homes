import Link from "next/link";
import Container from "@/components/Container";
import ChangeOrdersManager from "@/components/member/ChangeOrdersManager";
import Upsell from "@/components/member/Upsell";
import { card, Eyebrow } from "@/components/ui";
import { publicStages } from "@/data/stages-public";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getProject } from "@/lib/project";
import { changeOrderTotals, getChangeOrders } from "@/lib/records";

export const metadata = pageMeta({
  title: "Change orders",
  description: "Log every change order and see the running total against your budget.",
  path: "/changes",
});

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default async function ChangesPage() {
  const { viewer, paid } = await requireMember("/changes");
  const [rows, projectResult] = paid ? await Promise.all([getChangeOrders(viewer.user.id), getProject(viewer.user.id)]) : [[], {}];
  const totals = changeOrderTotals(rows);
  const budget = Number(projectResult?.project?.budget_usd || 0);
  const pct = budget ? (totals.approved / budget) * 100 : null;
  const stages = publicStages.map(({ slug, id, title }) => ({ slug, id, title }));

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Change orders</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Most budget overruns arrive as change orders. Log each one with its price before the work starts, and
        watch the total against your budget.
      </p>
      <div className="mt-8">
        {!paid ? (
          <Upsell title="Keep change orders under control" text="Log every extra, see approved and pending totals against your budget, and keep it all in your report. Included in every paid plan." />
        ) : (
          <>
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className={`${card} p-5`}>
                <p className="text-sm text-cream-dim">Approved extras</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{usd(totals.approved)}</p>
                {pct !== null ? (
                  <p className={`mt-1 text-sm font-semibold ${pct > 10 ? "text-[#b91c1c]" : pct > 5 ? "text-[#b45309]" : "text-[#15803d]"}`}>
                    {pct.toFixed(1)}% of your {usd(budget)} budget
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-cream-dim">
                    <Link href="/project" className="font-semibold text-gold">Add your budget</Link> to see the percentage.
                  </p>
                )}
              </div>
              <div className={`${card} p-5`}>
                <p className="text-sm text-cream-dim">Waiting for your decision</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{usd(totals.proposed)}</p>
              </div>
              <div className={`${card} p-5`}>
                <p className="text-sm text-cream-dim">If you approve them all</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{usd(totals.approved + totals.proposed)}</p>
                {budget ? <p className="mt-1 text-xs text-cream-dim">{(((totals.approved + totals.proposed) / budget) * 100).toFixed(1)}% of budget</p> : null}
              </div>
            </div>
            <ChangeOrdersManager rows={rows} stages={stages} />
          </>
        )}
      </div>
    </Container>
  );
}
