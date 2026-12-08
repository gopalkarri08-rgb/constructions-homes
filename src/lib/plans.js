export function paymentCurrency() {
  return (process.env.NEXT_PUBLIC_PAYMENT_CURRENCY || "USD").toUpperCase();
}

/**
 * Passes are one-time payments sized to the project type. Every pass opens every stage and
 * tool; only the price, length and AI allowance differ. "monthly" and "stage" are kept for
 * members who bought them before December 2026 and are no longer sold.
 */
export const PASSES = {
  buyer: {
    id: "buyer",
    name: "Buying from a builder",
    price: 79,
    months: 12,
    projectType: "production",
    rank: 1,
    cadence: "12 months",
    summary: "Walkthroughs, the purchase agreement, pre-drywall and final checks, and the warranty walkthrough.",
  },
  renovation: {
    id: "renovation",
    name: "Renovation",
    price: 99,
    months: 6,
    projectType: "major_renovation",
    rank: 2,
    cadence: "6 months",
    summary: "The stages your renovation touches, lead and asbestos checks, contract and bid review, and every tracker.",
  },
  addition: {
    id: "addition",
    name: "Addition",
    price: 149,
    months: 12,
    projectType: "addition",
    rank: 3,
    cadence: "12 months",
    summary: "Every stage of the addition, the checks for joining new work to the house, and every tracker.",
  },
  full_pass: {
    id: "full_pass",
    name: "New custom home",
    price: 299,
    months: 18,
    projectType: "new_custom",
    rank: 4,
    cadence: "18 months",
    summary: "All 8 stages from foundation to handover, every AI review and tracker, through the warranty walkthrough.",
    recommended: true,
  },
};

export const EXTENSION = {
  id: "extension",
  name: "Extra month",
  price: 19,
  months: 1,
  cadence: "1 month",
  summary: "One more month on your current pass, for a project that runs long.",
};

const LEGACY = {
  monthly: { id: "monthly", name: "Monthly", price: 59, months: 1, cadence: "per month", summary: "All stages, billed monthly.", legacy: true },
  stage: { id: "stage", name: "Stage-wise", price: 49, months: 6, cadence: "per stage", summary: "One stage for 6 months.", legacy: true },
};

export const PLANS = Object.fromEntries(
  Object.entries({ ...PASSES, extension: EXTENSION, ...LEGACY }).map(([id, plan]) => [id, { ...plan, amountMinor: plan.price * 100 }]),
);

/** Plans that can be bought now. */
export function isPlanId(value) {
  return Object.hasOwn(PASSES, value) || value === "extension";
}

export function isPassId(value) {
  return Object.hasOwn(PASSES, value);
}

/** The pass that fits a project type on the house form. */
export function passForProject(constructionType) {
  return Object.values(PASSES).find((pass) => pass.projectType === constructionType)?.id ?? "full_pass";
}

/**
 * What this member pays for a plan right now. Upgrading from a live pass costs the difference;
 * an extension needs a live pass. Returns { ok, amount, credit, from, message }.
 */
export function quote(planId, memberships, now = new Date()) {
  const live = (memberships ?? []).filter((m) => {
    const expiry = m.expires_at ? new Date(m.expires_at) : null;
    if (m.status === "active") return !expiry || expiry > now;
    if (m.status === "cancelled") return expiry && expiry > now;
    return false;
  });
  const best = live
    .map((m) => (m.plan === "monthly" ? PASSES.full_pass : PASSES[m.plan]))
    .filter(Boolean)
    .sort((a, b) => b.rank - a.rank)[0];
  if (planId === "extension") {
    if (!live.some((m) => isPassId(m.plan) || m.plan === "monthly" || m.plan === "extension")) {
      return { ok: false, message: "An extra month adds time to a pass. Choose a pass first." };
    }
    return { ok: true, amount: EXTENSION.price, credit: 0, from: null };
  }
  const plan = PASSES[planId];
  if (!plan) return { ok: false, message: "Choose a plan." };
  if (best && best.rank >= plan.rank) {
    return { ok: false, message: `Your ${best.name} pass already covers this. Add an extra month if you need more time.` };
  }
  const credit = best ? best.price : 0;
  return { ok: true, amount: plan.price - credit, credit, from: best?.id ?? null };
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
export const REFUND_CONDITIONS = `Ask within ${REFUND.days} days of paying, before you have used more than ${REFUND.maxAiReviews} AI reviews or ticked off checks in more than ${REFUND.maxStages} stages.`;
