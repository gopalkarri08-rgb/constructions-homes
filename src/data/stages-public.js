/**
 * Public stage catalogue.
 * Titles and teasers only. The checklists and red flags live in
 * src/content/stages, which is server-only and must not be imported here.
 */

export const publicStages = [
  {
    id: 1,
    slug: "site-preparation-foundation",
    icon: "structure",
    title: "Site Preparation & Foundation",
    teaser:
      "Clearing, excavation, footings, and the foundation: slab-on-grade, crawlspace, or full basement. Members learn what to confirm before the frame starts.",
  },
  {
    id: 2,
    slug: "framing",
    icon: "woodwork",
    title: "Framing",
    teaser:
      "Floors, walls, headers, shear walls, and the roof structure. Members see the frame while it is still open.",
  },
  {
    id: 3,
    slug: "dry-in",
    icon: "openings",
    title: "Dry-In",
    teaser:
      "Roofing, the weather-resistive barrier, windows, exterior doors, and flashing. Members learn what “dried in” should actually mean.",
  },
  {
    id: 4,
    slug: "mep-rough-in",
    icon: "masonry",
    title: "Mechanical Rough-Ins",
    teaser:
      "Plumbing, electrical, and HVAC while the walls are open, and the rough-in inspections that should pass before they close.",
  },
  {
    id: 5,
    slug: "insulation-air-sealing",
    icon: "plaster",
    title: "Insulation & Air Sealing",
    teaser:
      "Air sealing first, then insulation matched to the climate zone. Members see the checks before drywall covers them.",
  },
  {
    id: 6,
    slug: "drywall",
    icon: "paint",
    title: "Drywall",
    teaser:
      "Hang, tape, mud, sand, and prime. Members learn the difference between finish levels before paint goes on.",
  },
  {
    id: 7,
    slug: "interior-finishes",
    icon: "flooring",
    title: "Interior Finishes",
    teaser:
      "Cabinets, flooring, paint, trim, fixtures, and appliances. Members see where allowances and change orders usually show up.",
  },
  {
    id: 8,
    slug: "exterior-handover",
    icon: "handover",
    title: "Exterior Finishes & Handover",
    teaser:
      "Siding, grading, final inspections, the certificate of occupancy, the punch list, and the warranties that should change hands.",
  },
];

export function getPublicStage(slug) {
  return publicStages.find((stage) => stage.slug === slug) ?? null;
}

export function isStageSlug(slug) {
  return publicStages.some((stage) => stage.slug === slug);
}
