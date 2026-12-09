import "server-only";
import { redirect } from "next/navigation";
import { LEGAL } from "@/lib/legal";

/** Sends a signed-in member to agree to the current Terms first, then back to where they were going. */
export function requireCurrentTerms(viewer, path) {
  if (!viewer?.user || !viewer.profile) return;
  if (viewer.profile.terms_version === LEGAL.version) return;
  redirect(`/accept-terms?next=${encodeURIComponent(path)}`);
}
