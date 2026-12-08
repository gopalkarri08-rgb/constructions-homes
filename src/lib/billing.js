import "server-only";
import crypto from "crypto";
import Razorpay from "razorpay";
import { createAdminClient } from "@/lib/supabase/admin";
import { addMonths, isPassId, PLANS } from "@/lib/plans";
import { isStageSlug } from "@/data/stages-public";

export function getRazorpay() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return null;
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

export function signaturesMatch(expected, received) {
  if (!expected || !received) return false;
  const left = Buffer.from(expected);
  const right = Buffer.from(received);
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

export function orderSignature(orderId, paymentId) {
  return crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
}

export function subscriptionSignature(paymentId, subscriptionId) {
  return crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${paymentId}|${subscriptionId}`)
    .digest("hex");
}

export function webhookSignature(rawBody) {
  return crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");
}

async function logPayment(admin, row) {
  const { error } = await admin.from("payments").insert(row);
  if (!error) return { duplicate: false };
  if (error.code === "23505") return { duplicate: true };
  throw error;
}

export async function grantFixedTerm({
  userId,
  plan,
  stageSlug = null,
  paymentId,
  orderId = null,
  amount = null,
  event = "payment.captured",
  eventId = null,
}) {
  if (!isPassId(plan) && plan !== "extension" && plan !== "stage") {
    throw new Error("This grant is only for a fixed-term plan.");
  }
  if (plan === "stage" && !isStageSlug(stageSlug)) {
    throw new Error("Unknown stage.");
  }

  const admin = createAdminClient();
  if (!admin) throw new Error("Service role is not configured.");

  const logged = await logPayment(admin, {
    user_id: userId,
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_event_id: eventId,
    event,
    amount,
    plan,
    stage_slug: stageSlug,
    status: "captured",
  });
  if (logged.duplicate) {
    const { data: already } = await admin
      .from("memberships")
      .select("id")
      .eq("razorpay_payment_id", paymentId)
      .maybeSingle();
    if (already) return { ok: true, duplicate: true };
  }

  const now = new Date();
  const { data: rows, error: readError } = await admin
    .from("memberships")
    .select("id, plan, stage_slug, expires_at, status")
    .eq("user_id", userId);
  if (readError) throw readError;
  const live = (rows ?? []).filter(
    (row) => (row.status === "active" || row.status === "cancelled") && (!row.expires_at || new Date(row.expires_at) > now),
  );

  if (plan === "extension") {
    // One more month on the pass that ends last.
    const target = live
      .filter((row) => row.plan !== "stage")
      .sort((a, b) => (b.expires_at || "9999").localeCompare(a.expires_at || "9999"))[0];
    if (!target) throw new Error("No live pass to extend.");
    if (!target.expires_at) return { ok: true };
    const { error } = await admin
      .from("memberships")
      .update({ expires_at: addMonths(new Date(target.expires_at), PLANS.extension.months).toISOString(), razorpay_payment_id: paymentId })
      .eq("id", target.id);
    if (error) throw error;
    return { ok: true };
  }

  const months = PLANS[plan].months;
  const same = live.find((row) => row.plan === plan && (row.stage_slug || null) === (stageSlug || null));
  const sameExpiry = same?.expires_at ? new Date(same.expires_at) : null;
  const expiresAt = addMonths(sameExpiry && sameExpiry > now ? sameExpiry : now, months).toISOString();

  if (same) {
    const { error } = await admin
      .from("memberships")
      .update({ status: "active", expires_at: expiresAt, razorpay_order_id: orderId, razorpay_payment_id: paymentId })
      .eq("id", same.id);
    if (error) throw error;
  } else {
    const { error } = await admin.from("memberships").insert({
      user_id: userId,
      plan,
      stage_slug: stageSlug,
      status: "active",
      starts_at: now.toISOString(),
      expires_at: expiresAt,
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
    });
    if (error) throw error;
  }
  if (isPassId(plan)) {
    // All stages replaces single stages and older passes, so those end now.
    const smaller = live.filter((row) => (isPassId(row.plan) && row.plan !== plan) || row.plan === "stage").map((row) => row.id);
    if (smaller.length) await admin.from("memberships").update({ status: "expired", expires_at: now.toISOString() }).in("id", smaller);
  }

  return { ok: true };
}

export async function syncMonthly({
  userId,
  subscriptionId,
  status,
  expiresAt,
  paymentId = null,
  event,
  eventId = null,
  amount = null,
}) {
  const admin = createAdminClient();
  if (!admin) throw new Error("Service role is not configured.");

  if (paymentId || eventId) {
    await logPayment(admin, {
      user_id: userId,
      razorpay_payment_id: paymentId,
      razorpay_subscription_id: subscriptionId,
      razorpay_event_id: eventId,
      event,
      amount,
      plan: "monthly",
      status,
    });
  }

  const { data: existing, error: readError } = await admin
    .from("memberships")
    .select("id")
    .eq("razorpay_subscription_id", subscriptionId)
    .maybeSingle();
  if (readError) throw readError;

  const row = {
    user_id: userId,
    plan: "monthly",
    stage_slug: null,
    status,
    expires_at: expiresAt,
    razorpay_subscription_id: subscriptionId,
    razorpay_payment_id: paymentId,
  };

  if (existing) {
    const { error } = await admin.from("memberships").update(row).eq("id", existing.id);
    if (error) throw error;
  } else {
    const { error } = await admin.from("memberships").insert({
      ...row,
      starts_at: new Date().toISOString(),
    });
    if (error) throw error;
  }

  return { ok: true };
}

export function describePlan(plan, stageTitle) {
  if (plan === "stage") return `${PLANS.stage.name} · ${stageTitle ?? "one stage"}`;
  const entry = PLANS[plan];
  return entry ? `${entry.name} · ${entry.cadence}` : "Membership";
}
