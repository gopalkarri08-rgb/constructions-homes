import "server-only";

import { dodoConfigured } from "@/lib/dodo";

/** Which checkout is live. Dodo Payments takes over when its keys are set. */
export function paymentsAvailability() {
  if (dodoConfigured()) return { provider: "dodo", orders: true, monthly: false, webhook: true };
  const keyId = process.env.RAZORPAY_KEY_ID || "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
  const orders = Boolean(keyId && keySecret);
  return {
    provider: orders ? "razorpay" : null,
    orders,
    monthly: orders && Boolean(process.env.RAZORPAY_MONTHLY_PLAN_ID),
    webhook: Boolean(process.env.RAZORPAY_WEBHOOK_SECRET),
  };
}
