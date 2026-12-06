import Container from "@/components/Container";
import DrawsManager from "@/components/member/DrawsManager";
import Upsell from "@/components/member/Upsell";
import { card, Eyebrow } from "@/components/ui";
import { requireMember, stageProgress } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getDraws } from "@/lib/records";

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
  const stageList = stages.map(({ slug, id, title }) => ({ slug, id, title }));

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Records</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Payments</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Add each payment (draw) from your contract and link it to the stage it pays for. We warn you when
        checks in that stage are still open, so you never pay ahead of the work.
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
            <DrawsManager draws={draws} stages={stageList} progress={progress} />
          </>
        )}
      </div>
    </Container>
  );
}
