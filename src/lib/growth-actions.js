"use server";

import { revalidatePath } from "next/cache";
import { grantFixedTerm } from "@/lib/billing";
import { findPromo, normalizeCode } from "@/lib/promo";
import { createAdminClient } from "@/lib/supabase/admin";
import { getViewer } from "@/lib/session";
import { isStageSlug } from "@/data/stages-public";
import { isFreeStage } from "@/lib/access";
import { recordEvent } from "@/lib/track";

/** Redeem a gift code from a partner: opens the plan without a payment. */
export async function redeemGift(_prev, formData) {
  const viewer = await getViewer();
  if (!viewer.user) return { error: "Log in first." };
  const code = normalizeCode(formData.get("code"));
  const found = await findPromo(code, { kind: "gift", userId: viewer.user.id });
  if (!found.ok) return { error: found.message, code };
  const plan = found.promo.gift_plan;
  const stageSlug = plan === "stage" ? String(formData.get("stage") || "") : null;
  if (plan === "stage" && (!isStageSlug(stageSlug) || isFreeStage(stageSlug))) {
    return { error: "Choose the stage you want to open.", needsStage: true, code };
  }
  const admin = createAdminClient();
  if (!admin) return { error: "Codes are not switched on yet." };
  const { data: counted } = await admin.rpc("use_promo_code", { p_code: code });
  if (counted !== true) return { error: "That code has been used up." };
  const { error: dup } = await admin.from("promo_redemptions").insert({ code, user_id: viewer.user.id });
  if (dup) return { error: "You have already used this code." };
  try {
    await grantFixedTerm({
      userId: viewer.user.id,
      plan,
      stageSlug,
      paymentId: `gift:${code}:${viewer.user.id}`,
      amount: 0,
      event: "gift.redeemed",
    });
  } catch {
    return { error: "Could not open the plan. Contact us and we will fix it." };
  }
  await recordEvent("gift_redeemed", { userId: viewer.user.id, path: "/redeem" });
  revalidatePath("/dashboard");
  return { ok: true, plan };
}

/** Language the AI answers in. */
export async function setLanguage(formData) {
  const viewer = await getViewer();
  if (!viewer.user) return;
  const language = formData.get("language") === "es" ? "es" : "en";
  const admin = createAdminClient();
  await admin?.from("profiles").update({ language }).eq("id", viewer.user.id);
  revalidatePath("/account");
}
