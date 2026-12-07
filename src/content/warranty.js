/**
 * The 11-month walkthrough: what to look at before the usual one-year
 * workmanship warranty ends. Typical terms are 1 year workmanship and
 * materials, 2 years for plumbing, electrical and HVAC systems, and 10 years
 * for major structural defects; the owner's own warranty document governs.
 */
export const WARRANTY_TERMS = [
  { id: "workmanship", label: "Workmanship and materials", months: 12 },
  { id: "systems", label: "Plumbing, electrical and HVAC systems", months: 24 },
  { id: "structural", label: "Major structural defects", months: 120 },
];

export const WARRANTY_CHECKLIST = [
  {
    area: "Structure and drywall",
    items: [
      "Drywall cracks at corners of doors and windows, and nail pops (wait until after the first heating season, then list them all)",
      "Doors that stick, swing open by themselves, or no longer latch",
      "Floors that squeak, bounce or have a dip you can see with a long level",
      "Cracks in the foundation wider than about 1/8 inch, or any crack with one side higher than the other",
      "Gaps where trim, baseboard or crown has pulled away",
    ],
  },
  {
    area: "Water and moisture",
    items: [
      "Stains on ceilings, especially under bathrooms and at the roof valleys",
      "Damp or musty smell in the basement, crawlspace or closets on outside walls",
      "Caulk and grout cracked around tubs, showers, sinks and the backsplash",
      "Water under sinks: run each faucet for a minute and look with a flashlight",
      "Gutters and downspouts carrying water at least 4–6 feet from the house; soil still sloping away",
      "Condensation or fogging between double-pane window glass",
    ],
  },
  {
    area: "Roof and exterior",
    items: [
      "Missing, lifted or nail-popped shingles; ask the builder to check from the roof",
      "Siding gaps, cracked caulk at windows and trim, and paint failing",
      "Cracks in the driveway, walks and patio that have widened or settled",
      "Exterior doors sealing tightly: no daylight at the weatherstripping",
    ],
  },
  {
    area: "Systems",
    items: [
      "Every room heating and cooling evenly; a room more than a few degrees off is worth a written note",
      "HVAC filter changed and the condensate line draining",
      "Every outlet and switch working; GFCI and AFCI breakers trip and reset",
      "Water heater: no rust or water at the base; relief valve pipe dry",
      "Toilets that run, rock, or are loose at the floor",
      "Exhaust fans in baths and the range hood venting outside, not into the attic",
    ],
  },
  {
    area: "Finishes",
    items: [
      "Cabinet doors and drawers aligned and closing; no peeling edges",
      "Countertop seams lifting or separating",
      "Hardwood gaps or cupping; tile cracks or hollow-sounding tiles",
      "Paint touch-ups that show",
    ],
  },
];
