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
  draft: true,
};

export function contactEmail() {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL || null;
}
