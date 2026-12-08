/**
 * Public stage catalogue.
 * costShare and costUsd: share of average US construction cost from the NAHB
 * Cost of Constructing a Home 2024 survey (national average, $428,215 total).
 * Exterior-handover combines exterior wall finish and final steps; dry-in
 * combines roofing and windows/doors; interior finishes excludes insulation
 * and drywall, which have their own stages.
 * Titles and teasers only. The checklists and red flags live in
 * src/content/stages, which is server-only and must not be imported here.
 */

export const publicStages = [
  {
    id: 1,
    slug: "site-preparation-foundation",
    inspection: "Footing and foundation inspections",
    costShare: 10.5,
    costUsd: 44748,
    free: false,
    icon: "structure",
    title: "Site Preparation & Foundation",
    teaser:
      "Clearing, excavation, footings, and the foundation: slab-on-grade, crawlspace, or full basement. Members learn what to confirm before the frame starts.",
  },
  {
    id: 2,
    slug: "framing",
    inspection: "Frame inspection",
    costShare: 16.6,
    costUsd: 70982,
    free: true,
    icon: "woodwork",
    title: "Framing",
    teaser:
      "Floors, walls, headers, shear walls, and the roof structure. Members see the frame while it is still open.",
  },
  {
    id: 3,
    slug: "dry-in",
    inspection: "Roof and house-wrap checks in many cities",
    costShare: 7.6,
    costUsd: 32722,
    free: false,
    icon: "openings",
    title: "Dry-In",
    teaser:
      "Roofing, the weather-resistive barrier, windows, exterior doors, and flashing. Members learn what “dried in” should actually mean.",
  },
  {
    id: 4,
    slug: "mep-rough-in",
    inspection: "Plumbing, electrical and HVAC rough-in inspections",
    costShare: 19.2,
    costUsd: 82319,
    free: false,
    icon: "masonry",
    title: "Mechanical Rough-Ins",
    teaser:
      "Plumbing, electrical, and HVAC while the walls are open, and the rough-in inspections that should pass before they close.",
  },
  {
    id: 5,
    slug: "insulation-air-sealing",
    inspection: "Insulation or energy inspection",
    costShare: 1.6,
    costUsd: 6992,
    free: false,
    icon: "plaster",
    title: "Insulation & Air Sealing",
    teaser:
      "Air sealing first, then insulation matched to the climate zone. Members see the checks before drywall covers them.",
  },
  {
    id: 6,
    slug: "drywall",
    inspection: "Usually no city inspection, so your walkthrough matters",
    costShare: 3.3,
    costUsd: 13962,
    free: false,
    icon: "paint",
    title: "Drywall",
    teaser:
      "Hang, tape, mud, sand, and prime. Members learn the difference between finish levels before paint goes on.",
  },
  {
    id: 7,
    slug: "interior-finishes",
    inspection: "No city inspection, so quality is up to you",
    costShare: 19.3,
    costUsd: 82437,
    free: false,
    icon: "flooring",
    title: "Interior Finishes",
    teaser:
      "Cabinets, flooring, paint, trim, fixtures, and appliances. Members see where allowances and change orders usually show up.",
  },
  {
    id: 8,
    slug: "exterior-handover",
    inspection: "Final inspection and Certificate of Occupancy",
    costShare: 12.2,
    costUsd: 52160,
    free: false,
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
