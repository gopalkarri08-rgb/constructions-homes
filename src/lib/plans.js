export function paymentCurrency() {
  return (process.env.NEXT_PUBLIC_PAYMENT_CURRENCY || "USD").toUpperCase();
}

export const PLANS = {
  full_pass: {
    id: "full_pass",
    name: "Full Project Pass",
    price: 399,
    amountMinor: 39900,
    months: 12,
    cadence: "12 months",
    summary: "All 8 stages, progress tracking and the photo assistant, for a year.",
    recommended: true,
  },
  monthly: {
    id: "monthly",
    name: "Monthly",
    price: 59,
    amountMinor: 5900,
    months: 1,
    cadence: "per month",
    summary: "All 8 stages and the photo assistant. Cancel anytime.",
    recommended: false,
  },
  stage: {
    id: "stage",
    name: "Stage-wise",
    price: 49,
    amountMinor: 4900,
    months: 6,
    cadence: "per stage",
    summary: "6 months of access to the stage you choose.",
    recommended: false,
  },
};

export function isPlanId(value) {
  return value === "full_pass" || value === "monthly" || value === "stage";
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
