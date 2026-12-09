export function paymentCurrency() {
  return (process.env.NEXT_PUBLIC_PAYMENT_CURRENCY || "USD").toUpperCase();
}

/**
 * Two plans, both one-time payments:
 *   One stage ($39): one stage of your choice for 3 months. Buy another stage any time, during or
 *   after; buying the same stage again adds 3 months.
 *   All stages ($199): every stage for 18 months. What you paid for live single stages counts
 *   toward it. An extra month ($19) adds time to All stages.
 * The project-type passes and the monthly plan are kept only for members who already bought them.
 */
export const SELLING = {
  stage: {
    id: "stage",
    name: "One stage",
    price: 39,
    months: 3,
    rank: 1,
    cadence: "3 months",
    summary: "The full checklist for one stage you choose, with AI photo review for that stage. Buy the next stage whenever you get to it.",
  },
  full_pass: {
    id: "full_pass",
    name: "All stages",
    price: 199,
    months: 18,
    rank: 2,
    cadence: "18 months",
    summary: "Every stage from start to handover, with bid and contract reviews and every tracker. Cheaper than single stages once you need six or more.",
    recommended: true,
  },
};

export const EXTENSION = {
  id: "extension",
  name: "Extra month",
  price: 19,
  months: 1,
  cadence: "1 month",
  summary: "One more month on All stages, for a project that runs long.",
};

/** No longer sold. They keep opening every stage until they end. */
const LEGACY = {
  buyer: { id: "buyer", name: "Buying from a builder", price: 79, months: 12, cadence: "12 months", summary: "All stages.", legacy: true },
  renovation: { id: "renovation", name: "Renovation", price: 99, months: 6, cadence: "6 months", summary: "All stages.", legacy: true },
  addition: { id: "addition", name: "Addition", price: 149, months: 12, cadence: "12 months", summary: "All stages.", legacy: true },
  monthly: { id: "monthly", name: "Monthly", price: 59, months: 1, cadence: "per month", summary: "All stages, billed monthly.", legacy: true },
};

/** Kept for callers that list passes; these are the plans that open every stage. */
export const PASSES = { full_pass: SELLING.full_pass };

export const PLANS = Object.fromEntries(
  Object.entries({ ...SELLING, extension: EXTENSION, ...LEGACY }).map(([id, plan]) => [id, { ...plan, amountMinor: plan.price * 100 }]),
);

/** Plans that can be bought now. */
export function isPlanId(value) {
  return Object.hasOwn(SELLING, value) || value === "extension";
}

/** Plans that open every stage (All stages, plus the older project-type passes). */
export function isPassId(value) {
  return ["full_pass", "buyer", "renovation", "addition"].includes(value);
}

/** Every project is offered the same two plans now; kept so older callers still work. */
export function passForProject() {
  return "full_pass";
}

function liveMemberships(memberships, now) {
  return (memberships ?? []).filter((m) => {
    const expiry = m.expires_at ? new Date(m.expires_at) : null;
    if (m.status === "active") return !expiry || expiry > now;
    if (m.status === "cancelled") return expiry && expiry > now;
    return false;
  });
}

/**
 * What this member pays right now. Returns { ok, amount, credit, from, message }.
 * One stage needs a stage slug; All stages takes off what live single stages cost.
 */
export function quote(planId, memberships, now = new Date(), stageSlug = null) {
  const live = liveMemberships(memberships, now);
  const allStages = live.find((m) => isPassId(m.plan) || m.plan === "monthly");

  if (planId === "extension") {
    if (!allStages) return { ok: false, message: "An extra month adds time to All stages. Single stages can be bought again for 3 more months." };
    return { ok: true, amount: EXTENSION.price, credit: 0, from: null };
  }
  if (planId === "stage") {
    if (allStages) return { ok: false, message: "You already have every stage open. Add an extra month if you need more time." };
    const again = stageSlug && live.some((m) => m.plan === "stage" && m.stage_slug === stageSlug);
    return { ok: true, amount: SELLING.stage.price, credit: 0, from: null, again: Boolean(again) };
  }
  if (planId === "full_pass") {
    if (allStages) return { ok: false, message: "You already have every stage open. Add an extra month if you need more time." };
    const stages = live.filter((m) => m.plan === "stage").length;
    const credit = stages * SELLING.stage.price;
    if (credit >= SELLING.full_pass.price) {
      return { ok: false, message: "Your single stages already add up to more than All stages. Contact us and we will switch you over for free." };
    }
    return { ok: true, amount: SELLING.full_pass.price - credit, credit, from: credit ? "stage" : null, stages };
  }
  return { ok: false, message: "Choose a plan." };
}

export function formatMoney(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: paymentCurrency(),
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWhen(iso) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function addMonths(date, months) {
  const next = new Date(date.getTime());
  next.setMonth(next.getMonth() + months);
  return next;
}

/** Money-back guarantee: one place for the terms shown on every page and checked in admin. */
export const REFUND = { days: 7, maxAiReviews: 2, maxStages: 2 };
export const REFUND_SHORT = `${REFUND.days}-day money-back guarantee`;
export const REFUND_CONDITIONS = `Ask within ${REFUND.days} days of paying, before you have used more than ${REFUND.maxAiReviews} AI reviews (and, for All stages, before ticking off checks in more than ${REFUND.maxStages} stages).`;
