/**
 * One place for the business details the legal pages need.
 * Fill these in (and remove `draft`) once a lawyer has reviewed the pages.
 */
export const LEGAL = {
  operator: "Constructions.homes",
  // e.g. "Constructions Homes LLC, a Delaware limited liability company". Null hides the line.
  entity: null,
  // e.g. "the State of Delaware". Null hides the governing-law clause.
  governingLaw: null,
  effective: "December 7, 2026",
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
