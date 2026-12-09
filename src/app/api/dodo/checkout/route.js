import { NextResponse } from "next/server";
import { createCheckout, dodoConfigured } from "@/lib/dodo";
import { SITE_URL } from "@/lib/email/send";
import { isPlanId, quote } from "@/lib/plans";
import { getViewer } from "@/lib/session";
import { isStageSlug } from "@/data/stages-public";
import { createAdminClient } from "@/lib/supabase/admin";
import { LEGAL } from "@/lib/legal";
import { isFreeStage } from "@/lib/access";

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
  const amountMinor = Math.round(priced.amount * 100);
  if (amountMinor < 100) return NextResponse.json({ error: "Nothing to pay for this plan." }, { status: 400 });

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "Payments are not switched on yet." }, { status: 503 });
  const { data: row, error } = await admin
    .from("checkouts")
    .insert({ user_id: viewer.user.id, provider: "dodo", plan, amount_minor: amountMinor, credit_from: priced.from, stage_slug: stageSlug })
    .select("id")
    .single();
  if (error) return NextResponse.json({ error: "Could not start the payment. Try again." }, { status: 503 });

  try {
    const { checkoutUrl, sessionId } = await createCheckout({
      productKind: priced.credit ? "upgrade" : plan,
      amountMinor,
      email: viewer.user.email,
      name: viewer.profile?.name || undefined,
      returnUrl: `${SITE_URL}/dashboard?paid=pending`,
      metadata: { checkout_id: row.id, user_id: viewer.user.id, plan, ...(stageSlug ? { stage_slug: stageSlug } : {}) },
    });
    await admin.from("checkouts").update({ session_id: sessionId }).eq("id", row.id);
    return NextResponse.json({ url: checkoutUrl });
  } catch (cause) {
    console.error("dodo checkout failed", String(cause?.message || cause).slice(0, 200));
    await admin.from("checkouts").update({ status: "failed" }).eq("id", row.id);
    return NextResponse.json({ error: "Payment could not start. Try again in a moment." }, { status: 502 });
  }
}
