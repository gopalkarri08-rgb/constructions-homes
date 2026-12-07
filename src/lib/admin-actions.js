"use server";

import { revalidatePath } from "next/cache";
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
