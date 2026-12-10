import { NextResponse } from "next/server";
import { grantFixedTerm } from "@/lib/billing";
import { consumePromo } from "@/lib/promo";
import { verifyWebhook } from "@/lib/dodo";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * Dodo Payments webhook. A pass turns on only when the payment succeeded, it matches a
 * checkout we created, and at least the amount we asked for was paid.
 */
export async function POST(request) {
  const raw = await request.text();
  if (!verifyWebhook(request.headers, raw)) return NextResponse.json({ error: "Bad signature" }, { status: 401 });
  const event = JSON.parse(raw || "{}");
  const eventId = request.headers.get("webhook-id");
  const data = event.data || {};
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "Not configured" }, { status: 503 });

  try {
    if (event.type === "payment.succeeded") {
      const checkoutId = data.metadata?.checkout_id;
      if (!checkoutId) return NextResponse.json({ ok: true, ignored: "no checkout" });
      const { data: checkout } = await admin.from("checkouts").select("*").eq("id", checkoutId).maybeSingle();
      if (!checkout) return NextResponse.json({ ok: true, ignored: "unknown checkout" });
      if (checkout.status === "paid") return NextResponse.json({ ok: true, duplicate: true });
      if (data.metadata?.user_id !== checkout.user_id) return NextResponse.json({ error: "User mismatch" }, { status: 400 });
      if (String(data.currency || "USD").toUpperCase() !== "USD" || Number(data.total_amount) < checkout.amount_minor) {
        await admin.from("checkouts").update({ status: "failed", payment_id: data.payment_id }).eq("id", checkout.id);
        return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
      }
      await grantFixedTerm({
        userId: checkout.user_id,
        plan: checkout.plan,
        stageSlug: checkout.stage_slug || null,
        paymentId: data.payment_id,
        orderId: checkout.id,
        amount: Number(data.total_amount),
        event: "dodo.payment.succeeded",
        eventId,
      });
      await admin.from("checkouts").update({ status: "paid", payment_id: data.payment_id, paid_at: new Date().toISOString() }).eq("id", checkout.id);
      if (checkout.promo_code) await consumePromo(checkout.promo_code, checkout.user_id, checkout.id);
      await admin.from("events").insert({ name: "paid", user_id: checkout.user_id, path: `/checkout?plan=${checkout.plan}` });
      return NextResponse.json({ ok: true });
    }

    if (event.type === "refund.succeeded") {
      // A full refund ends the pass that payment bought. Partial refunds are left to the admin.
      if (data.is_partial) return NextResponse.json({ ok: true, ignored: "partial refund" });
      await admin.from("memberships").update({ status: "expired", expires_at: new Date().toISOString() }).eq("razorpay_payment_id", data.payment_id);
      await admin.from("checkouts").update({ status: "refunded" }).eq("payment_id", data.payment_id);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true, ignored: event.type });
  } catch (cause) {
    console.error("dodo webhook failed", String(cause?.message || cause).slice(0, 200));
    return NextResponse.json({ error: "Could not process" }, { status: 500 });
  }
}
