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
import { cookies } from "next/headers";
import { discounted, findPromo, normalizeCode, partnerDiscountCode } from "@/lib/promo";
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
  const jar = await cookies();
  // A code typed or linked wins; otherwise a partner's discount from their referral link.
  const codeInput = normalizeCode(params.code ?? jar.get("ch_code")?.value ?? "") || (await partnerDiscountCode(jar.get("ch_ref")?.value));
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
  // A discount code from the link, the form below, or a shared link visited earlier.
  const promoCheck = codeInput && priced?.ok ? await findPromo(codeInput, { kind: "discount", plan: planId, userId: viewer.user.id }) : null;
  const promo = promoCheck?.ok ? promoCheck.promo : null;
  const finalPrice = priced?.ok ? (promo ? discounted(priced.amount, promo.percent_off).amountMinor / 100 : priced.amount) : plan?.price;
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
              {promo ? <span className="mr-3 text-2xl text-cream-dim line-through">{formatMoney(priced.amount)}</span> : null}
              {formatMoney(finalPrice)}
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
            {priced?.ok ? (
              <form method="get" className="mt-5 flex flex-wrap items-end gap-2">
                <input type="hidden" name="plan" value={plan.id} />
                {stage ? <input type="hidden" name="stage" value={stage.slug} /> : null}
                <label className="text-sm text-cream-dim">
                  Discount code
                  <input
                    name="code"
                    defaultValue={codeInput}
                    autoCapitalize="characters"
                    className="mt-1 block h-10 w-44 rounded-lg border border-line bg-ink-soft px-3 text-sm uppercase text-cream"
                  />
                </label>
                <button type="submit" className="h-10 rounded-lg border border-line px-4 text-sm font-semibold text-cream hover:border-cream/30">
                  Apply
                </button>
                {promo ? (
                  <p className="w-full text-sm text-[#15803d]">
                    Code {promo.code}: {promo.percent_off}% off applied.
                  </p>
                ) : promoCheck && !promoCheck.ok ? (
                  <p role="alert" className="w-full text-sm text-[#b91c1c]">{promoCheck.message}</p>
                ) : null}
              </form>
            ) : null}
            {priced && !priced.ok ? (
              <p className="mt-4 rounded-lg border border-line bg-panel px-4 py-3 text-sm text-cream">
                {priced.message}{" "}
                <Link href="/pricing" className="font-semibold text-gold">See the plans</Link>
              </p>
            ) : null}
            <div className="mt-8">
              {priced && !priced.ok ? null : ready ? (
                payments.provider === "dodo" ? (
                  <DodoPayButton plan={plan.id} stageSlug={stage?.slug} code={promo?.code} label={`Pay ${formatMoney(finalPrice)}`} />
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
