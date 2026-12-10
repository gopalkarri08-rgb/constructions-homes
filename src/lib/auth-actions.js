"use server";

import { redirect } from "next/navigation";
import { noteSignup } from "@/lib/track";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe-next";
import { SITE_URL } from "@/lib/email/send";
import { createAdminClient, createPlainClient, listAllFiles } from "@/lib/supabase/admin";
import { LEGAL } from "@/lib/legal";

// Links in sign-up and reset emails always point at the real site, never at a header a request sent.
async function origin() {
  return SITE_URL;
}

function authError(error) {
  const message = error?.message || "";
  if (/already registered|already exists/i.test(message)) {
    return "An account with this email already exists. Log in instead.";
  }
  if (/invalid login|invalid credentials/i.test(message)) {
    return "Those details did not match. Check the email and password, or reset it.";
  }
  if (/password/i.test(message) && /weak|short|least/i.test(message)) {
    return "Use a password of at least 8 characters.";
  }
  return "That did not work. Try again in a moment.";
}

export async function signUp(_prev, formData) {
  if (!isSupabaseConfigured()) {
    return { error: "Accounts are not configured yet." };
  }

  const name = String(formData.get("name") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const next = safeNext(formData.get("next"));

  if (!name) {
    return { error: "Add your name." };
  }
  if (formData.get("accept") !== "yes") {
    return { error: "Tick the box to agree to the Terms of Service and Privacy Policy." };
  }
  if (!email.includes("@")) {
    return { error: "Enter the email you want on this account." };
  }
  if (password.length < 8) {
    return { error: "Use a password of at least 8 characters." };
  }

  const supabase = await createClient();
  const site = await origin();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${site}/auth/callback?next=${encodeURIComponent(next)}`,
      data: { name, location },
    },
  });

  if (error) return { error: authError(error) };
  if (data.user?.id) await recordAcceptance(data.user.id);
  if (data.user?.id) await noteSignup(data.user);
  if (data.session) redirect(next);
  redirect(`/signup/check-email?email=${encodeURIComponent(email)}&next=${encodeURIComponent(next)}`);
}

/** Sends the sign-up confirmation email again. Supabase limits how often this can be sent. */
export async function resendConfirmation(_prev, formData) {
  if (!isSupabaseConfigured()) return { error: "Accounts are not configured yet." };
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const next = safeNext(formData.get("next"));
  if (!email.includes("@")) return { error: "Enter the email you signed up with." };
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  if (error) {
    if (/security purposes|rate|too many/i.test(error.message || "")) return { error: "Please wait a minute before asking for another email." };
    return { error: "Could not send the email. Try again in a minute." };
  }
  return { message: `Sent again to ${email}. Check your spam folder too.` };
}

export async function signIn(_prev, formData) {
  if (!isSupabaseConfigured()) {
    return { error: "Accounts are not configured yet." };
  }

  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const next = safeNext(formData.get("next"));

  if (!email || !password) {
    return { error: "Enter your email and password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: authError(error) };
  redirect(next);
}

export async function requestPasswordReset(_prev, formData) {
  if (!isSupabaseConfigured()) {
    return { error: "Accounts are not configured yet." };
  }

  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!email.includes("@")) {
    return { error: "Enter the email on the account." };
  }

  const supabase = await createClient();
  const site = await origin();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${site}/auth/callback?next=/reset-password`,
  });

  if (error) return { error: "The reset email could not be sent. Try again in a moment." };
  return {
    message: "If an account exists for that email, a reset link is on its way.",
  };
}

export async function updatePassword(_prev, formData) {
  if (!isSupabaseConfigured()) {
    return { error: "Accounts are not configured yet." };
  }

  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  if (password.length < 8) return { error: "Use a password of at least 8 characters." };
  if (password !== confirm) return { error: "The two passwords do not match." };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "The password could not be changed. Request a new reset link." };
  redirect("/account");
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}

/** Change password from the Account page. Email accounts confirm the current password first. */
export async function changePassword(_prev, formData) {
  const supabase = await createClient();
  const { data } = (await supabase?.auth.getUser()) ?? {};
  const user = data?.user;
  if (!user) return { error: "Log in again to change your password." };
  const current = String(formData.get("current") || "");
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  if (password.length < 8) return { error: "Use a new password of at least 8 characters." };
  if (password !== confirm) return { error: "The two new passwords do not match." };
  const hasPassword = (user.identities || []).some((identity) => identity.provider === "email");
  if (hasPassword) {
    if (!current) return { error: "Enter your current password." };
    const check = createPlainClient();
    const { error } = await check.auth.signInWithPassword({ email: user.email, password: current });
    if (error) return { error: "Your current password is not right." };
  }
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: /different from the old/i.test(error.message || "") ? "Choose a password you have not used here before." : "Could not change the password. Try again." };
  return { message: "Password changed." };
}

/** Change email: Supabase sends a confirmation link; the change applies once it is clicked. */
export async function changeEmail(_prev, formData) {
  const supabase = await createClient();
  const { data } = (await supabase?.auth.getUser()) ?? {};
  if (!data?.user) return { error: "Log in again to change your email." };
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." };
  if (email === data.user.email) return { error: "That is already your email." };
  const { error } = await supabase.auth.updateUser(
    { email },
    { emailRedirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent("/account?email=changed")}` },
  );
  if (error) return { error: /already/i.test(error.message || "") ? "That email is used by another account." : "Could not start the change. Try again in a minute." };
  return { message: `Check ${email} for a confirmation link. Your email changes once you click it.` };
}

/** Deletes the account, its uploads and every record. Needs the word DELETE typed in. */
export async function deleteAccount(_prev, formData) {
  if (String(formData.get("confirm") || "").trim() !== "DELETE") return { error: "Type DELETE in capitals to confirm." };
  const supabase = await createClient();
  const { data } = (await supabase?.auth.getUser()) ?? {};
  const user = data?.user;
  if (!user) return { error: "Log in again to delete your account." };
  const admin = createAdminClient();
  if (!admin) return { error: "Deletion is not available right now. Contact us and we will do it." };
  for (const bucket of ["site-photos", "bids"]) {
    const paths = await listAllFiles(admin, bucket, user.id);
    for (let i = 0; i < paths.length; i += 100) await admin.storage.from(bucket).remove(paths.slice(i, i + 100));
  }
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) return { error: "Could not delete the account. Contact us and we will do it." };
  await supabase.auth.signOut().catch(() => {});
  redirect("/?account=deleted");
}

/** Stores which Terms version this person agreed to, and when (the record a court would ask for). */
async function recordAcceptance(userId) {
  const admin = createAdminClient();
  if (!admin || !userId) return;
  await admin
    .from("profiles")
    .update({ terms_version: LEGAL.version, terms_accepted_at: new Date().toISOString() })
    .eq("id", userId)
    .then(() => null, () => null);
}

/** "I agree" on the accept-terms page (Google sign-ups and updated Terms). */
export async function acceptTerms(_prev, formData) {
  if (formData.get("accept") !== "yes") return { error: "Tick the box to agree before continuing." };
  const supabase = await createClient();
  const { data } = (await supabase?.auth.getUser()) ?? {};
  if (!data?.user) return { error: "Log in again to continue." };
  await noteSignup(data.user);
  await recordAcceptance(data.user.id);
  redirect(safeNext(formData.get("next")));
}
