/**
 * One place for the business details the legal pages need.
 * Fill these in (and remove `draft`) once a lawyer has reviewed the pages.
 */
export const LEGAL = {
  operator: "Constructions.homes",
  // e.g. "Constructions Homes LLC, a Delaware limited liability company". Null hides the line.
  entity: null,
  // The state whose law governs the Terms (with the Federal Arbitration Act).
  governingLaw: "the State of Delaware",
  effective: "December 9, 2026",
  // Bump this whenever the Terms or Privacy Policy change in a way people should agree to again.
  version: "2026-12-09",
  draft: false,
};

export function contactEmail() {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL || null;
}

/**
 * Who writes and reviews the guide. Shown on About, as the byline on guides and posts, and as the
 * author in their structured data. Fill in name and background; null hides the byline.
 */
export const AUTHOR = {
  name: null, // e.g. "Gopal Karri"
  role: null, // e.g. "Founder"
  background: null, // e.g. "15 years managing residential builds in Texas; licensed general contractor (TX #…)"
  reviewer: null, // e.g. "Reviewed by Jane Doe, PE, licensed structural engineer (CA)"
};
