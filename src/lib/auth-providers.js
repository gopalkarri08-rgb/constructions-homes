import "server-only";

/**
 * Whether Google sign-in is switched on in Supabase. Checked from the project's public auth
 * settings (cached for 5 minutes) so the button never leads to a raw "provider is not enabled" page.
 */
export async function googleSignInEnabled() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return false;
  try {
    const response = await fetch(`${url}/auth/v1/settings`, {
      headers: { apikey: key },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return false;
    const data = await response.json();
    return Boolean(data?.external?.google);
  } catch {
    return false;
  }
}
