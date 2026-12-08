import { NextResponse } from "next/server";
import { getViewer } from "@/lib/session";
import { getRazorpay } from "@/lib/billing";
import { paymentsAvailability } from "@/lib/payments-config";
import { isPlanId, paymentCurrency, PLANS, quote } from "@/lib/plans";
import { describePlan } from "@/lib/billing";
import { getPublicStage, isStageSlug } from "@/data/stages-public";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request) {
  const viewer = await getViewer();
  if (!viewer.configured) {
    return NextResponse.json({ error: "Accounts are not configured yet." }, { status: 503 });
  }
  if (!viewer.user) {
    return NextResponse.json({ error: "Log in before paying." }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const plan = body.plan;
  const stageSlug = body.stageSlug || null;
  if (!isPlanId(plan)) {
    return NextResponse.json({ error: "Choose a plan." }, { status: 400 });
  }

  const payments = paymentsAvailability();
  const razorpay = getRazorpay();
  // Only one checkout is live at a time. With Dodo switched on, Razorpay takes no new orders.
  if (payments.provider !== "razorpay") {
    return NextResponse.json({ error: "This checkout is closed. Use the Pay button on the checkout page." }, { status: 410 });
  }
  if (!razorpay || !payments.orders) {
    return NextResponse.json({ error: "Payments coming soon." }, { status: 503 });
  }

  if (plan === "stage" && !isStageSlug(stageSlug)) {
    return NextResponse.json({ error: "Choose a stage." }, { status: 400 });
  }

  const stage = stageSlug ? getPublicStage(stageSlug) : null;
  const description = describePlan(plan, stage?.title);
  // Upgrades pay the difference; an extension needs a live pass.
  const priced = quote(plan, viewer.memberships);
  if (!priced.ok) return NextResponse.json({ error: priced.message }, { status: 400 });

  try {
    if (plan === "monthly") {
      if (!payments.monthly) {
        return NextResponse.json({ error: "Payments coming soon." }, { status: 503 });
      }
      const subscription = await razorpay.subscriptions.create({
        plan_id: process.env.RAZORPAY_MONTHLY_PLAN_ID,
        total_count: 60,
        customer_notify: 1,
        notes: {
          user_id: viewer.user.id,
          plan: "monthly",
        },
      });

      const admin = createAdminClient();
      if (admin) {
        await admin.from("memberships").insert({
          user_id: viewer.user.id,
          plan: "monthly",
          stage_slug: null,
          status: "pending",
          razorpay_subscription_id: subscription.id,
        });
      }

      return NextResponse.json({
        mode: "subscription",
        keyId: process.env.RAZORPAY_KEY_ID,
        subscriptionId: subscription.id,
        currency: paymentCurrency(),
        description,
      });
    }

    const amount = Math.round(priced.amount * 100);
    if (amount < 100) return NextResponse.json({ error: "Nothing to pay for this plan." }, { status: 400 });
    const currency = paymentCurrency();
    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt: `ch_${viewer.user.id.slice(0, 8)}_${Date.now()}`.slice(0, 40),
      notes: {
        user_id: viewer.user.id,
        plan,
        stage_slug: stageSlug || "",
        amount_minor: String(amount),
        credit_from: priced.from || "",
      },
    });

    return NextResponse.json({
      mode: "order",
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount,
      currency,
      description,
    });
  } catch {
    return NextResponse.json(
      { error: "Payment could not be started. Try again in a moment." },
      { status: 502 },
    );
  }
}
