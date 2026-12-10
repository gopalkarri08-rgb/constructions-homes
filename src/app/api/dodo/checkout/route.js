import { NextResponse } from "next/server";
import { createCheckout, dodoConfigured } from "@/lib/dodo";
import { SITE_URL } from "@/lib/email/send";
import { isPlanId, quote } from "@/lib/plans";
import { getViewer } from "@/lib/session";
import { isStageSlug } from "@/data/stages-public";
import { createAdminClient } from "@/lib/supabase/admin";
import { LEGAL } from "@/lib/legal";
import { isFreeStage } from "@/lib/access";
import { discounted, findPromo, normalizeCode } from "@/lib/promo";
import { recordEvent } from "@/lib/track";

/** Starts a Dodo checkout for one stage, All stages (less what live stages cost), or an extra month. */
export async function POST(request) {
  if (!dodoConfigured()) return NextResponse.json({ error: "Payments are not switched on yet." }, { status: 503 });
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in before paying." }, { status: 401 });
  if (viewer.profile && viewer.profile.terms_version !== LEGAL.version) {
    return NextResponse.json({ error: "Agree to the updated Terms first, then try again." }, { status: 403 });
  }
  const body = await request.json().catch(() => ({}));
  const plan = String(body.plan || "");
  if (!isPlanId(plan)) return NextResponse.json({ error: "Choose a plan." }, { status: 400 });

  const stageSlug = plan === "stage" ? String(body.stageSlug || "") : null;
  if (plan === "stage" && !isStageSlug(stageSlug)) return NextResponse.json({ error: "Choose a stage." }, { status: 400 });
  if (plan === "stage" && isFreeStage(stageSlug)) return NextResponse.json({ error: "Framing is free with an account. Choose another stage." }, { status: 400 });
  const priced = quote(plan, viewer.memberships, new Date(), stageSlug);
  if (!priced.ok) return NextResponse.json({ error: priced.message }, { status: 400 });
  let amountMinor = Math.round(priced.amount * 100);
  if (amountMinor < 100) return NextResponse.json({ error: "Nothing to pay for this plan." }, { status: 400 });

  // Optional discount code. Checked again here; the page price is only a preview.
  const code = normalizeCode(body.code);
  let discountMinor = 0;
  if (code) {
    const found = await findPromo(code, { kind: "discount", plan, userId: viewer.user.id });
    if (!found.ok) return NextResponse.json({ error: found.message }, { status: 400 });
    const price = discounted(priced.amount, found.promo.percent_off);
    amountMinor = price.amountMinor;
    discountMinor = price.discountMinor;
  }

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "Payments are not switched on yet." }, { status: 503 });
  const { data: row, error } = await admin
    .from("checkouts")
    .insert({
      user_id: viewer.user.id,
      provider: "dodo",
      plan,
      amount_minor: amountMinor,
      credit_from: priced.from,
      stage_slug: stageSlug,
      promo_code: code || null,
      discount_minor: discountMinor,
    })
    .select("id")
    .single();
  if (error) return NextResponse.json({ error: "Could not start the payment. Try again." }, { status: 503 });

  try {
    const { checkoutUrl, sessionId } = await createCheckout({
      // A credit or a discount changes the price, so it goes through the pay-what-you-want product.
      productKind: priced.credit || discountMinor ? "upgrade" : plan,
      amountMinor,
      email: viewer.user.email,
      name: viewer.profile?.name || undefined,
      returnUrl: `${SITE_URL}/dashboard?paid=pending`,
      metadata: { checkout_id: row.id, user_id: viewer.user.id, plan, ...(stageSlug ? { stage_slug: stageSlug } : {}) },
    });
    await admin.from("checkouts").update({ session_id: sessionId }).eq("id", row.id);
    await recordEvent("checkout_started", { userId: viewer.user.id, path: `/checkout?plan=${plan}` });
    return NextResponse.json({ url: checkoutUrl });
  } catch (cause) {
    console.error("dodo checkout failed", String(cause?.message || cause).slice(0, 200));
    await admin.from("checkouts").update({ status: "failed" }).eq("id", row.id);
    return NextResponse.json({ error: "Payment could not start. Try again in a moment." }, { status: 502 });
  }
}
