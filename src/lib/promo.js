import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

export function normalizeCode(raw) {
  return String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
}

/**
 * Look up a code for this user. Returns { ok, promo } or { ok: false, message } in plain words.
 * kind: "discount" for checkout codes, "gift" for the Redeem page.
 */
export async function findPromo(rawCode, { kind, plan = null, userId = null } = {}) {
  const code = normalizeCode(rawCode);
  if (code.length < 4) return { ok: false, message: "Enter the code." };
  const admin = createAdminClient();
  if (!admin) return { ok: false, message: "Codes are not switched on yet." };
  const { data: promo } = await admin.from("promo_codes").select("*").eq("code", code).maybeSingle();
  if (!promo || !promo.active) return { ok: false, message: "That code is not valid." };
  if (promo.kind !== kind) {
    return {
      ok: false,
      message: kind === "gift" ? "That is a discount code. Use it at checkout." : "That is a gift code. Use it on the Redeem page.",
    };
  }
  if (promo.expires_at && new Date(promo.expires_at) <= new Date()) return { ok: false, message: "That code has expired." };
  if (promo.max_uses && promo.uses >= promo.max_uses) return { ok: false, message: "That code has been used up." };
  if (plan && kind === "discount" && !(promo.plans || []).includes(plan)) return { ok: false, message: "That code does not apply to this plan." };
  if (userId) {
    const { data: used } = await admin.from("promo_redemptions").select("id").eq("code", code).eq("user_id", userId).maybeSingle();
    if (used) return { ok: false, message: "You have already used this code." };
  }
  return { ok: true, promo };
}

/** Price after a percentage discount, rounded to whole cents and never below $1. */
export function discounted(amountDollars, percentOff) {
  const cents = Math.round(amountDollars * 100);
  const off = Math.round((cents * percentOff) / 100);
  return { amountMinor: Math.max(100, cents - off), discountMinor: Math.min(off, cents - 100) };
}

/** Count one use and remember who used it. Called once the payment (or gift) has gone through. */
export async function consumePromo(code, userId, checkoutId = null) {
  const admin = createAdminClient();
  if (!admin || !code) return false;
  const { error } = await admin.from("promo_redemptions").insert({ code, user_id: userId, checkout_id: checkoutId });
  if (error) return false; // Already used by this user.
  const { data } = await admin.rpc("use_promo_code", { p_code: code });
  return data === true;
}

/** The discount code tied to a partner's referral code, if they have an active one. */
export async function partnerDiscountCode(refCode) {
  const ref = normalizeCode(refCode);
  if (!ref) return "";
  const admin = createAdminClient();
  if (!admin) return "";
  const { data: partner } = await admin.from("partners").select("id").eq("ref_code", ref).maybeSingle();
  if (!partner) return "";
  const { data: promo } = await admin
    .from("promo_codes")
    .select("code")
    .eq("partner_id", partner.id)
    .eq("kind", "discount")
    .eq("active", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return promo?.code || "";
}
