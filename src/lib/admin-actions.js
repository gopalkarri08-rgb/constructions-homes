"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

const MONTH = 30 * 24 * 60 * 60 * 1000;

async function adminOnly() {
  const viewer = await getViewer();
  if (!viewer.user || !isAdmin(viewer.user)) throw new Error("Not allowed");
  const admin = createAdminClient();
  if (!admin) throw new Error("Service role not configured");
  return admin;
}

function addMonths(fromIso, months) {
  const base = Math.max(Date.now(), fromIso ? Date.parse(fromIso) : 0);
  return new Date(base + months * MONTH).toISOString();
}

/**
 * Give or extend all-stage access for one customer, e.g. a refund replacement, a goodwill
 * extension, or a long build. Extends the live Full Project Pass if there is one.
 */
export async function grantAccess(formData) {
  const admin = await adminOnly();
  const userId = String(formData.get("user_id") || "");
  const months = Math.min(Math.max(Number(formData.get("months")) || 0, 1), 24);
  if (!/^[0-9a-f-]{36}$/.test(userId)) throw new Error("Bad user");
  const { data: rows } = await admin
    .from("memberships")
    .select("id, plan, status, expires_at")
    .eq("user_id", userId)
    .eq("plan", "full_pass")
    .in("status", ["active", "cancelled"])
    .order("expires_at", { ascending: false, nullsFirst: true })
    .limit(1);
  const live = rows?.[0];
  if (live && live.expires_at !== null) {
    await admin.from("memberships").update({ status: "active", expires_at: addMonths(live.expires_at, months) }).eq("id", live.id);
  } else if (!live) {
    await admin.from("memberships").insert({ user_id: userId, plan: "full_pass", status: "active", expires_at: addMonths(null, months) });
  }
  revalidatePath("/admin/customers");
}

/** End a customer's access now (all plans). */
export async function endAccess(formData) {
  const admin = await adminOnly();
  const userId = String(formData.get("user_id") || "");
  if (!/^[0-9a-f-]{36}$/.test(userId)) throw new Error("Bad user");
  await admin
    .from("memberships")
    .update({ status: "expired", expires_at: new Date().toISOString() })
    .eq("user_id", userId)
    .in("status", ["active", "cancelled", "pending"]);
  revalidatePath("/admin/customers");
}

/** Mark a reported problem as handled. */
export async function closeReport(formData) {
  const admin = await adminOnly();
  const id = String(formData.get("id") || "");
  if (!/^[0-9a-f-]{36}$/.test(id)) throw new Error("Bad report");
  await admin.from("content_reports").update({ status: "done" }).eq("id", id);
  revalidatePath("/admin");
}

const CODE = /^[A-Z0-9-]{4,40}$/;

/** Back to the codes page with a message instead of an error screen. */
function fail(message) {
  redirect(`/admin/codes?error=${encodeURIComponent(message)}`);
}

function cleanCode(raw) {
  return String(raw || "").trim().toUpperCase().replace(/\s+/g, "-").replace(/[^A-Z0-9-]/g, "");
}

/** Create a discount code, e.g. LAUNCH20 for 20% off. */
export async function createDiscountCode(formData) {
  const admin = await adminOnly();
  const code = cleanCode(formData.get("code"));
  const percent = Math.round(Number(formData.get("percent_off")));
  if (!CODE.test(code)) fail("Codes are 4 to 40 letters, numbers or dashes.");
  if (!(percent >= 1 && percent <= 90)) fail("Discount must be 1 to 90 percent. Use a gift code for free access.");
  const plans = ["stage", "full_pass", "extension"].filter((p) => formData.get(`plan_${p}`) === "on");
  const maxUses = Number(formData.get("max_uses")) || null;
  const expires = String(formData.get("expires_at") || "");
  const partnerId = String(formData.get("partner_id") || "") || null;
  const { error } = await admin.from("promo_codes").insert({
    code,
    kind: "discount",
    percent_off: percent,
    plans: plans.length ? plans : ["stage", "full_pass"],
    max_uses: maxUses && maxUses > 0 ? Math.floor(maxUses) : null,
    expires_at: expires ? new Date(`${expires}T23:59:59Z`).toISOString() : null,
    partner_id: partnerId,
    note: String(formData.get("note") || "").slice(0, 200) || null,
  });
  if (error) fail(error.code === "23505" ? "That code already exists." : "Could not save the code.");
  revalidatePath("/admin/codes");
}

/** Make a batch of single-use gift codes for a partner to hand out. */
export async function createGiftCodes(formData) {
  const admin = await adminOnly();
  const prefix = cleanCode(formData.get("prefix")).slice(0, 12) || "GIFT";
  const count = Math.min(Math.max(Math.floor(Number(formData.get("count")) || 0), 1), 200);
  const plan = formData.get("gift_plan") === "stage" ? "stage" : "full_pass";
  const partnerId = String(formData.get("partner_id") || "") || null;
  const expires = String(formData.get("expires_at") || "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rows = Array.from({ length: count }, () => {
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    const tail = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
    return {
      code: `${prefix}-${tail}`,
      kind: "gift",
      gift_plan: plan,
      max_uses: 1,
      partner_id: partnerId,
      expires_at: expires ? new Date(`${expires}T23:59:59Z`).toISOString() : null,
      note: String(formData.get("note") || "").slice(0, 200) || null,
    };
  });
  const { error } = await admin.from("promo_codes").insert(rows);
  if (error) fail("Could not create the codes.");
  revalidatePath("/admin/codes");
}

/** Turn a code on or off. */
export async function toggleCode(formData) {
  const admin = await adminOnly();
  const code = cleanCode(formData.get("code"));
  const active = formData.get("active") === "true";
  await admin.from("promo_codes").update({ active }).eq("code", code);
  revalidatePath("/admin/codes");
}

/** Add a lender, realtor or inspector with their own referral code for links. */
export async function createPartner(formData) {
  const admin = await adminOnly();
  const name = String(formData.get("name") || "").trim().slice(0, 120);
  if (!name) fail("Add a name.");
  const kinds = ["lender", "realtor", "inspector", "builder", "other"];
  const kind = kinds.includes(formData.get("kind")) ? formData.get("kind") : "other";
  const ref = cleanCode(formData.get("ref_code")) || null;
  if (ref && !CODE.test(ref)) fail("Referral codes are 4 to 40 letters, numbers or dashes.");
  const { error } = await admin.from("partners").insert({
    name,
    kind,
    email: String(formData.get("email") || "").trim().slice(0, 200) || null,
    ref_code: ref,
    notes: String(formData.get("notes") || "").slice(0, 500) || null,
  });
  if (error) fail(error.code === "23505" ? "That referral code is taken." : "Could not save the partner.");
  revalidatePath("/admin/codes");
}
