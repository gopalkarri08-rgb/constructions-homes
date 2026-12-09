import Link from "next/link";
import { requireCurrentTerms } from "@/lib/terms-gate";
import { redirect } from "next/navigation";
import Container from "@/components/Container";
import PayButton from "@/components/PayButton";
import DodoPayButton from "@/components/DodoPayButton";
import { getPublicStage, publicStages } from "@/data/stages-public";
import { isFreeStage } from "@/lib/access";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { formatMoney, isPlanId, PLANS, quote, REFUND_CONDITIONS, REFUND_SHORT } from "@/lib/plans";
import { getViewer } from "@/lib/session";
import { getProject } from "@/lib/project";
import { projectStages } from "@/lib/build-profile";

export const metadata = pageMeta({
  title: "Checkout",
  description: "Pay for Constructions.homes.",
  path: "/checkout",
});

export default async function CheckoutPage({ searchParams }) {
  const params = await searchParams;
  const planId = params.plan;
  const stageSlug = params.stage || "";
  const viewer = await getViewer();
  const query = new URLSearchParams();
  if (planId) query.set("plan", planId);
  if (stageSlug) query.set("stage", stageSlug);
  const next = `/checkout?${query.toString()}`;

  if (!viewer.configured) {
    return (
      <Container className="py-16">
        <h1 className="font-display text-4xl font-semibold text-cream">Checkout</h1>
        <p className="mt-4 max-w-lg text-cream-dim">Accounts are not connected yet.</p>
      </Container>
    );
  }
  if (!viewer.user) redirect(`/login?next=${encodeURIComponent(next)}`);
  requireCurrentTerms(viewer, next);

  const payments = paymentsAvailability();
  const plan = isPlanId(planId) ? PLANS[planId] : null;
  const stage = planId === "stage" ? getPublicStage(stageSlug) : null;
  // Someone who already has every stage open is told so, instead of being offered a stage to buy.
  const allOpen = planId === "stage" && !quote("stage", viewer.memberships).ok;
  const needsStage = planId === "stage" && !allOpen && (!stage || isFreeStage(stage.slug));
  const ready = payments.orders;
  const priced = plan && !needsStage ? quote(planId, viewer.memberships, new Date(), stage?.slug) : null;
  const invalid = !plan;
  const owned = new Set((viewer.memberships ?? []).filter((m) => m.plan === "stage" && m.status === "active" && (!m.expires_at || new Date(m.expires_at) > new Date())).map((m) => m.stage_slug));
  // Stages in this project first; the stage the work is at (or the next one not owned) is picked by default.
  const { project } = needsStage ? await getProject(viewer.user.id) : { project: null };
  const included = new Set(project ? projectStages(project).filter((e) => e.included).map((e) => e.slug) : publicStages.map((e) => e.slug));
  const paidStages = publicStages.filter((s) => !isFreeStage(s.slug));
  const choices = [...paidStages.filter((s) => included.has(s.slug)), ...paidStages.filter((s) => !included.has(s.slug))];
  const currentIndex = project?.current_stage_slug ? publicStages.findIndex((s) => s.slug === project.current_stage_slug) : -1;
  const preferred =
    choices.find((s) => included.has(s.slug) && !owned.has(s.slug) && publicStages.findIndex((p) => p.slug === s.slug) >= currentIndex) ??
    choices.find((s) => !owned.has(s.slug)) ??
    choices[0];

  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-lg">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Checkout</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
          {invalid ? "Choose a plan" : plan.name}
        </h1>
        {stage && !needsStage ? <p className="mt-2 text-lg text-cream">{stage.title}</p> : null}
        {invalid ? (
          <p className="mt-4 text-cream-dim">
            That link does not match a membership.{" "}
            <Link href="/pricing" className="text-gold underline decoration-gold/40 underline-offset-4">
              See the plans
            </Link>
            .
          </p>
        ) : needsStage ? (
          <form method="get" className="mt-6">
            <input type="hidden" name="plan" value="stage" />
            <p className="text-cream-dim">Which stage do you need? {formatMoney(plan.price)} for {plan.cadence}. You can buy other stages whenever you get to them.</p>
            <div className="mt-4 space-y-2">
              {choices.map((s) => (
                <label key={s.slug} className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-ink-soft px-4 py-3 text-cream has-[:checked]:border-gold">
                  <input type="radio" name="stage" value={s.slug} defaultChecked={s.slug === preferred?.slug} className="accent-gold" />
                  {s.title}
                  {!included.has(s.slug) ? <span className="ml-auto text-xs text-cream-dim">Not in your project</span> : null}
                  {owned.has(s.slug) ? <span className="ml-auto text-xs text-cream-dim">You have this · adds 3 months</span> : null}
                </label>
              ))}
            </div>
            <button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-lg bg-gold px-6 text-sm font-semibold text-white hover:bg-gold-bright">
              Continue
            </button>
            <p className="mt-3 text-sm text-cream-dim">Framing is free with an account. Need six or more? <Link href="/checkout?plan=full_pass" className="font-semibold text-gold">All stages</Link> costs less than buying them one by one.</p>
          </form>
        ) : (
          <>
            <p className="mt-5 font-display text-5xl font-semibold text-cream">
              {formatMoney(priced?.ok ? priced.amount : plan.price)}
            </p>
            <p className="mt-2 text-sm text-gold">One time · {plan.cadence}</p>
            {priced?.ok && priced.credit ? (
              <p className="mt-2 text-sm text-cream-dim">
                {formatMoney(plan.price)} minus {formatMoney(priced.credit)} for the {priced.stages === 1 ? "stage" : `${priced.stages} stages`} you already have open.
              </p>
            ) : null}
            {priced?.again ? (
              <p className="mt-2 text-sm text-cream-dim">You already have this stage. Paying again adds {plan.cadence} to it.</p>
            ) : null}
            <p className="mt-4 text-base leading-7 text-cream-dim">{plan.summary}</p>
            {priced && !priced.ok ? (
              <p className="mt-4 rounded-lg border border-line bg-panel px-4 py-3 text-sm text-cream">
                {priced.message}{" "}
                <Link href="/pricing" className="font-semibold text-gold">See the plans</Link>
              </p>
            ) : null}
            <div className="mt-8">
              {priced && !priced.ok ? null : ready ? (
                payments.provider === "dodo" ? (
                  <DodoPayButton plan={plan.id} stageSlug={stage?.slug} label={`Pay ${formatMoney(priced?.ok ? priced.amount : plan.price)}`} />
                ) : (
                  <PayButton
                  plan={plan.id}
                  stageSlug={stage?.slug}
                  label={`Pay ${formatMoney(priced?.ok ? priced.amount : plan.price)}`}
                />
                )
              ) : (
                <p className="inline-flex h-12 items-center rounded-lg border border-line px-5 text-sm text-cream-dim">
                  Payments coming soon
                </p>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-dim">
              A secure payment window opens next. Access opens as soon as the payment is confirmed. {REFUND_SHORT}:{" "}
              {REFUND_CONDITIONS}{" "}
              <Link href="/refunds" className="font-semibold text-gold">Refund policy</Link>
            </p>
          </>
        )}
      </div>
    </Container>
  );
}
