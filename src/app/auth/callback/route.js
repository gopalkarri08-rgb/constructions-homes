import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe-next";
import { noteSignup } from "@/lib/track";
import { LEGAL } from "@/lib/legal";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const next = safeNext(url.searchParams.get("next"), "/dashboard");
  const toLogin = (reason) => NextResponse.redirect(new URL(`/login?${reason}&next=${encodeURIComponent(next)}`, url.origin));

  if (!code && !tokenHash) return toLogin("error=auth");

  const supabase = await createClient();
  if (!supabase) return toLogin("error=config");

  const { error } = tokenHash
    ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type: type || "email" })
    : await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    // A sign-up link opened in a different browser or app than the one that signed up: the
    // email is confirmed already, but this browser cannot be signed in from the link.
    return toLogin(code ? "confirmed=1" : "error=auth");
  }

  const { data: who } = await supabase.auth.getUser();
  if (who?.user) await noteSignup(who.user);

  // Google sign-ups ticked the Terms box before leaving; record it now that we know who they are.
  if (url.searchParams.get("terms") === LEGAL.version) {
    const { data } = await supabase.auth.getUser();
    const admin = createAdminClient();
    if (data?.user && admin) {
      await admin
        .from("profiles")
        .update({ terms_version: LEGAL.version, terms_accepted_at: new Date().toISOString() })
        .eq("id", data.user.id)
        .is("terms_version", null);
    }
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
