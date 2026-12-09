/**
 * More free guides, one search question each. Numbers come from the same sources as the
 * checklists: the 2021 IRC and IECC, NAHB and Census cost and time data, FEMA, USGS and EPA.
 */

const U = "2026-12-07";

export const moreGuides = [
  {
    slug: "how-deep-should-footings-be",
    title: "How deep should house footings be?",
    description: "Footing depth and size for a new house: the 12-inch code minimum, the frost line in cold states, and the widths for one to three stories.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/stage/site-preparation-foundation", label: "See the foundation checklist" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Under the 2021 International Residential Code (IRC), the bottom of a footing must be at least 12 inches below undisturbed ground (R403.1.4), and below the frost line wherever the ground freezes. Your building department publishes the frost depth for your area.",
        ],
      },
      {
        heading: "Typical frost depths",
        list: [
          "Warm climates (zones 1–2): 12 inches, the code minimum.",
          "Mild climates (zone 3): about 12–18 inches.",
          "Zone 4: about 18–30 inches.",
          "Zone 5: about 30–42 inches.",
          "Zone 6: about 42–60 inches. Zone 7: about 48–72 inches. Zone 8: 60 inches or more.",
          "Minnesota's code sets the depth itself: 42 inches in the south and 60 inches in the north.",
        ],
      },
      {
        heading: "How wide and thick",
        list: [
          "At least 12 inches wide and 6 inches thick for a typical one-story house (R403.1.1).",
          "Two stories on soft (1,500 psf) soil: about 15 inches wide. Three stories: up to about 23 inches.",
          "The footing sticks out at least 2 inches past the wall on each side.",
          "Footing concrete of at least 2,500 psi (Table R402.2). Exposed foundation walls, porches and steps need 3,000–3,500 psi where weathering is moderate or severe.",
        ],
      },
      {
        heading: "What to check on site",
        paragraphs: [
          "Measure from finished grade to the bottom of the trench before the pour. The bottom should be firm, undisturbed soil with no water, mud or frozen ground. If the soils report or the engineer asks for more, more is the rule.",
        ],
      },
    ],
  },
  {
    slug: "slab-vs-crawlspace-vs-basement",
    title: "Slab, crawlspace or basement: which foundation should you build?",
    description: "How the three common house foundations compare on cost, moisture, access for repairs, and climate, and what to check for each one.",
    updated: U,
    readMinutes: 6,
    cta: { href: "/stage/site-preparation-foundation", label: "See the checks for your foundation" },
    sections: [
      {
        heading: "Slab-on-grade",
        paragraphs: ["The cheapest and fastest. Pipes run under the concrete, so a leak later means breaking the floor. Common in warm climates and on flat lots."],
        list: [
          "Check the 6-mil (better 10–15-mil) plastic under the slab, lapped 6 inches.",
          "Test the under-slab drain lines before the pour: a 10-foot water column for 15 minutes.",
          "In zones 3 and colder, foam insulation at the slab edge.",
        ],
      },
      {
        heading: "Crawlspace",
        paragraphs: ["Costs more than a slab and lets plumbers and electricians reach the underside later. Moisture control decides whether it works."],
        list: [
          "A plastic ground cover over all the soil, lapped 6 inches and run up the walls.",
          "Either vented (1 sq ft of vent per 150 sq ft of floor) or sealed and conditioned, never a mix.",
          "An access opening at least 18 × 24 inches.",
        ],
      },
      {
        heading: "Basement",
        paragraphs: ["The most expensive and adds real space. Natural in cold climates, where footings already go 3–5 feet deep."],
        list: [
          "Damp-proofing from the footing to grade, and a drain in gravel around the footing.",
          "A sump pit and pump, or a drain to daylight.",
          "In radon areas, a gravel layer and a vent pipe under the slab.",
        ],
      },
    ],
  },
  {
    slug: "what-r-value-insulation-do-i-need",
    title: "What R-value insulation do I need for a new house?",
    description: "Attic, wall, floor, basement and slab insulation R-values by climate zone under the 2021 IECC, and how to check them before drywall.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/stage/insulation-air-sealing", label: "See the insulation checklist" },
    sections: [
      {
        heading: "Attic and walls by climate zone (2021 IECC)",
        list: [
          "Zone 1: attic R-30, walls R-13.",
          "Zones 2–3: attic R-49. Walls R-13 in zone 2; R-20, or R-13 plus R-5 foam board, in zone 3.",
          "Zones 4–8: attic R-60. Walls R-30, or R-20 plus R-5 board, or R-13 plus R-10 board.",
        ],
      },
      {
        heading: "Foundations",
        list: [
          "Slab edge: R-10 to 2 feet deep in zone 3, 4 feet deep in zones 4 and colder.",
          "Basement walls: R-5 board or R-13 cavity in zone 3; R-10 board in zone 4; R-15 board or R-19 cavity in zones 5–8.",
          "Floors over a crawlspace: R-13 in zones 1–2, R-19 in 3–4, R-30 in 5–6, R-38 in 7–8.",
        ],
      },
      {
        heading: "Your state may differ",
        paragraphs: [
          "States adopt different energy code editions; some still use the 2009 or 2015 IECC, which ask for less. The energy form on your permit is the legal minimum. Building to the 2021 numbers is a sound target either way.",
        ],
      },
      {
        heading: "How to check",
        list: [
          "Read the R-value printed on the batts and the depth markers in the attic (one per 300 sq ft).",
          "Look for gaps, and batts crushed behind wires and boxes.",
          "Photograph every wall before drywall covers it.",
        ],
      },
    ],
  },
  {
    slug: "blower-door-test-explained",
    title: "Blower-door test: what it is and what number to pass",
    description: "How a blower-door test measures air leakage in a new house, the 3 and 5 ACH50 limits in the energy code, and how to pass the first time.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stage/insulation-air-sealing", label: "See the air-sealing checks" },
    sections: [
      {
        heading: "What the test does",
        paragraphs: [
          "A tester fits a fan into an exterior door, pulls air out of the house and measures how much leaks back in. The result is air changes per hour at 50 pascals (ACH50). Lower is tighter.",
        ],
      },
      {
        heading: "The limits",
        list: [
          "2021 IECC prescriptive path: 5 ACH50 or less in climate zones 1–2, and 3 ACH50 or less in zones 3–8.",
          "No new house may exceed 5 ACH50 under any compliance path.",
          "Energy codes from the 2012 edition on require the test for new homes in most states.",
        ],
      },
      {
        heading: "Pass it the first time",
        list: [
          "Ask for a test before drywall, while leaks are still easy to seal.",
          "Seal top-plate holes, the rim joist, the attic hatch and gaps around windows.",
          "Get the final report in writing with the number on it.",
        ],
      },
    ],
  },
  {
    slug: "how-long-does-it-take-to-build-a-house",
    title: "How long does it take to build a house?",
    description: "Average build times for a new custom home from permit to completion, and how many weeks each construction stage usually takes.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stages", label: "See all eight stages" },
    sections: [
      {
        heading: "The averages",
        list: [
          "Homes built by a hired contractor on the owner's lot: about 12 months from permit to completion (Census Survey of Construction, 2024).",
          "Homes built for sale by a builder: about 7–8 months.",
          "Owner-built homes: about 15 months.",
        ],
      },
      {
        heading: "Weeks per stage",
        paragraphs: ["From NAHB's 2026 builder survey of built-for-sale homes; custom homes usually take longer at each step."],
        list: [
          "Site work and foundation: about 2 weeks each.",
          "Framing: about 3.7 weeks.",
          "Plumbing, electrical and HVAC rough-ins: about 3.7 weeks.",
          "Exterior finishes: about 3.4 weeks.",
          "Interior finishes: about 6.4 weeks, the longest stage.",
          "Final steps: about 3.6 weeks.",
        ],
      },
      {
        heading: "What slows a build",
        list: ["Waiting for inspections that were not booked ahead.", "Change orders after framing.", "Weather during the foundation and dry-in.", "Selections not made in time for orders."],
      },
    ],
  },
  {
    slug: "cost-to-build-a-house-per-square-foot",
    title: "How much does it cost to build a house per square foot?",
    description: "Median cost per square foot for custom homes by US region, how construction cost splits across the stages, and how to sanity-check a bid.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/payments", label: "See a typical payment schedule" },
    sections: [
      {
        heading: "Cost per square foot by region (custom homes started in 2024, not counting land)",
        list: [
          "National median: about $166.",
          "New England: about $190 or more. Middle Atlantic: about $188. East North Central: about $186.",
          "Mountain: about $169 or more. Pacific: about $167. South Atlantic: about $155.",
          "West South Central: about $138 or less. East South Central: about $129 or less.",
        ],
        paragraphs: ["Medians from NAHB's analysis of Census data: half of homes cost more, half less."],
      },
      {
        heading: "Where the money goes (NAHB 2024 cost survey)",
        list: [
          "Interior finishes: 24.1%.",
          "Plumbing, electrical and HVAC: 19.2%.",
          "Framing: 16.6%.",
          "Exterior finishes: 13.4%.",
          "Foundations: 10.5%.",
          "Site work: 7.6%.",
          "Final steps: 6.5%. Other: 2.1%.",
        ],
      },
      {
        heading: "Use it to check a bid",
        paragraphs: [
          "Divide the bid by the finished square feet. Far below the regional median usually means something is left out or the allowances are low. Compare each payment in the draw schedule with its stage's share: a draw much larger than its share pays ahead of the work.",
        ],
      },
    ],
  },
  {
    slug: "foundation-inspection-checklist",
    title: "Foundation inspection checklist for a new home",
    description: "What to check before the concrete is poured and before backfill: footing size and depth, steel, anchor bolts, vapor barrier and drainage.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/stage/site-preparation-foundation", label: "Open the foundation checklist" },
    sections: [
      {
        heading: "Before the footing pour",
        list: [
          "Trench bottom at least 12 inches below undisturbed ground and below the frost line, firm and dry.",
          "Forms at least 12 inches wide and 6 inches thick, wider for 2–3 stories on soft soil.",
          "Rebar on supports with about 3 inches of concrete cover to the soil.",
          "The footing inspection is booked before the truck.",
        ],
      },
      {
        heading: "Before a slab pour",
        list: [
          "4 inches of clean gravel or sand, then at least 6-mil plastic lapped 6 inches.",
          "Under-slab plumbing tested and inspected.",
          "Termite treatment done where termites are common, with a certificate.",
          "Slab at least 3-1/2 inches thick.",
        ],
      },
      {
        heading: "Before framing and backfill",
        list: [
          "Anchor bolts 1/2 inch, 7 inches deep, no more than 6 feet apart and within 12 inches of each plate end.",
          "Wall at least 6 inches above finished grade.",
          "Damp-proofing and the footing drain on a basement before any soil goes back.",
        ],
      },
    ],
  },
  {
    slug: "electrical-rough-in-checklist",
    title: "Electrical rough-in checklist: outlets, circuits and wire sizes",
    description: "What to check at electrical rough-in in a new house: outlet spacing, kitchen circuits, wire gauge, GFCI and smoke alarms, before the walls close.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stage/mep-rough-in", label: "Open the rough-in checklist" },
    sections: [
      {
        heading: "Outlets",
        list: [
          "No point along a wall more than 6 feet from an outlet; every wall 2 feet or wider gets one (NEC 210.52).",
          "Kitchen counters: no point more than 24 inches from an outlet, so about every 4 feet.",
          "An outlet within 36 inches of each bathroom sink, and outdoor outlets front and back.",
        ],
      },
      {
        heading: "Circuits and wire",
        list: [
          "14-gauge wire on 15-amp breakers, 12-gauge on 20-amp, 10-gauge on 30-amp.",
          "At least two 20-amp kitchen counter circuits, plus 20-amp circuits for bathrooms and laundry.",
          "GFCI protection at counters, bathrooms, garage, outdoors, basement and laundry.",
        ],
      },
      {
        heading: "Safety devices",
        list: [
          "Smoke alarms in each bedroom, outside sleeping areas and on every level, interconnected.",
          "Carbon monoxide alarms outside bedrooms when there is gas, a fireplace or an attached garage.",
        ],
      },
    ],
  },
  {
    slug: "plumbing-rough-in-checklist",
    title: "Plumbing rough-in checklist for a new house",
    description: "Drain slope, pressure tests, fixture spacing and what to look at before plumbing is covered in a new home.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stage/mep-rough-in", label: "Open the rough-in checklist" },
    sections: [
      {
        heading: "Drains and vents",
        list: [
          "Slope of 1/4 inch per foot for pipes 2-1/2 inches and smaller; 1/8 inch per foot for 3–6 inches.",
          "Each toilet at least 15 inches from center to a side wall, with 21 inches clear in front.",
          "Vents continue up through the roof as the code requires.",
        ],
      },
      {
        heading: "Tests before the walls close",
        list: [
          "Drains and vents: a 10-foot water column or 5 psi of air held for 15 minutes.",
          "Water lines: at least the working pressure (often 80–100 psi) held for 15 minutes.",
          "Ask to see the gauge, or the inspector's signed result.",
        ],
      },
      {
        heading: "At finish",
        list: ["Shower and tub water capped at 120°F.", "Showers at least 30 × 30 inches inside.", "A gas shutoff within 6 feet of each gas appliance."],
      },
    ],
  },
  {
    slug: "final-walkthrough-punch-list",
    title: "Final walkthrough and punch list for a new home",
    description: "How to run the final walkthrough on a new house, what to put on the punch list, and how much money to hold back until it is done.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/stage/exterior-handover", label: "Open the handover checklist" },
    sections: [
      {
        heading: "Before you walk it",
        list: [
          "The final inspection is passed and the certificate of occupancy is issued.",
          "Hold 5–10% of the contract until the punch list is closed, if your contract allows it.",
        ],
      },
      {
        heading: "Outside",
        list: [
          "Ground falls at least 6 inches in the first 10 feet from the house.",
          "Siding at least 6 inches above soil; downspouts discharge 4–6 feet out.",
          "Paving slopes away from the house at least 1/4 inch per foot.",
        ],
      },
      {
        heading: "Inside",
        list: [
          "Every door, window, faucet, outlet and switch works.",
          "Smoke and CO alarms are installed and tested.",
          "Paint, trim, flooring and cabinets are the products you approved, without damage.",
          "You have warranties, manuals and paint codes in hand.",
        ],
      },
    ],
  },
  {
    slug: "building-in-a-hurricane-zone",
    title: "Building a house in a hurricane zone: what to check",
    description: "Impact windows, roof-to-wall straps, sealed roof decks and nailing for new homes in Florida and the Gulf and Atlantic coasts.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/stage/dry-in", label: "See the dry-in checklist" },
    sections: [
      {
        heading: "Where hurricane rules apply",
        paragraphs: ["All of Florida and Hawaii build to high-wind rules. In Texas, Louisiana, Mississippi, Alabama, Georgia, the Carolinas and Virginia they apply in the coastal counties. Your permit lists the design wind speed."],
      },
      {
        heading: "The checks that matter",
        list: [
          "A strap or clip at every truss or rafter end, with every nail hole filled.",
          "Roof sheathing nailed every 6 inches, edges and field.",
          "A sealed roof deck: self-adhered tape at least 4 inches wide over every seam, or a full membrane.",
          "6 nails per shingle.",
          "Impact-rated windows, doors and garage door, or approved shutters, with labels that match the window schedule.",
        ],
      },
      {
        heading: "Paperwork",
        list: ["Florida Product Approval or Miami-Dade NOA numbers for each opening.", "A flood zone check and, in A or V zones, an elevation certificate."],
      },
    ],
  },
  {
    slug: "building-in-earthquake-country",
    title: "Building a house in earthquake country",
    description: "Seismic design categories for houses, the hold-downs and anchor bolts to check, and why the water heater needs straps.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stage/framing", label: "See the framing checklist" },
    sections: [
      {
        heading: "Seismic design categories",
        paragraphs: [
          "The residential code sorts locations into categories A to E. A–C need no special earthquake hardware for a typical house. D0, D1, D2 and E do. Much of California, Oregon, Washington, Utah, Alaska and parts of the central US near the New Madrid zone fall in D or E.",
        ],
      },
      {
        heading: "What to check",
        list: [
          "Hold-downs at the ends of shear walls, bolted and fully nailed.",
          "Anchor bolts with square plate washers at least 3 × 3 × 0.229 inches.",
          "Anchor bolts no more than 6 feet apart (4 feet for houses over 2 stories).",
          "Two straps on a tank water heater, in the upper and lower thirds, into studs.",
        ],
      },
    ],
  },
  {
    slug: "radon-resistant-new-construction",
    title: "Radon in a new house: build it in or test after?",
    description: "Which areas have high radon, what a passive radon system costs to build in, and the EPA level at which to add a fan.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stage/site-preparation-foundation", label: "See the foundation checklist" },
    sections: [
      {
        heading: "Where radon is high",
        paragraphs: ["The EPA maps every county into zones 1–3. Zone 1 has the highest predicted indoor radon. Large parts of the Upper Midwest, the Mountain West, Pennsylvania, Ohio and Kentucky are zone 1."],
      },
      {
        heading: "What to build in",
        list: [
          "4 inches of clean gravel under the slab, with the plastic sheet sealed.",
          "A 3- or 4-inch vent pipe from under the slab to at least 12 inches above the roof.",
          "An electrical outlet in the attic so a fan can be added later.",
        ],
      },
      {
        heading: "Test after move-in",
        paragraphs: ["Test every new house. At 4 pCi/L or higher, the EPA recommends fixing it, which with a passive pipe already in place usually means adding a fan."],
      },
    ],
  },
  {
    slug: "termite-treatment-new-construction",
    title: "Termite treatment for new construction",
    description: "When termite protection goes in on a new house, soil treatment versus bait systems, and the paperwork to get.",
    updated: U,
    readMinutes: 3,
    cta: { href: "/stage/site-preparation-foundation", label: "See the foundation checklist" },
    sections: [
      {
        heading: "When it happens",
        paragraphs: ["In termite areas (much of the South, the Southwest and California) the soil is treated after the forms and fill are ready and before the slab is poured, or a bait system goes in around the house. It cannot be redone the same way once the slab is on."],
      },
      {
        heading: "What to check",
        list: [
          "A licensed pest-control company, booked before the concrete truck.",
          "A written certificate with the date, product and warranty.",
          "Wood framing at least 8 inches above exposed soil and siding at least 6 inches.",
        ],
      },
    ],
  },
  {
    slug: "bedroom-egress-window-requirements",
    title: "Bedroom egress window requirements",
    description: "The minimum opening, width, height and sill height for bedroom escape windows under the residential code.",
    updated: U,
    readMinutes: 3,
    cta: { href: "/stage/dry-in", label: "See the window checks" },
    sections: [
      {
        heading: "The numbers (2021 IRC R310)",
        list: [
          "Net clear opening of at least 5.7 sq ft (5.0 sq ft on the ground floor).",
          "At least 20 inches wide and 24 inches high when open.",
          "Sill no higher than 44 inches above the floor.",
          "Basement bedrooms need an escape window or door too, with a window well big enough to climb out.",
        ],
      },
      {
        heading: "Common mistakes",
        list: ["A window that meets the area but not the 20-inch width.", "A sill raised for furniture to more than 44 inches.", "A substituted window series with a smaller opening."],
      },
    ],
  },
  {
    slug: "do-i-need-a-private-inspector",
    title: "Do I need a private inspector if the city inspects my new house?",
    description: "What city inspections cover and what they do not, where there are no inspections at all, and when a private phase inspector is worth it.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/inspections", label: "Track your inspections" },
    sections: [
      {
        heading: "What the city checks",
        paragraphs: ["A building inspector checks code minimums at a few points: footings, framing, rough-ins, insulation and final. They do not check your contract, your selections or workmanship beyond the code."],
      },
      {
        heading: "Places with no inspections",
        paragraphs: ["Unincorporated areas of Texas, and parts of states without a statewide residential code (such as Arizona, Colorado, Kansas, Missouri, Wyoming and most Vermont towns), may have no house inspections at all. There a private inspector is the only independent check."],
      },
      {
        heading: "When a private inspector is worth it",
        list: [
          "Before the foundation pour, at framing, before drywall, and at the end.",
          "When you cannot be on site often.",
          "Look for new-construction (phase) experience and an ICC residential inspector certification.",
        ],
      },
    ],
  },
  {
    slug: "how-to-handle-change-orders",
    title: "How to handle change orders on a new home",
    description: "What a change order should contain, how to keep them from blowing the budget, and when to say no.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/changes", label: "Track your change orders" },
    sections: [
      {
        heading: "What a change order must have",
        list: ["What changes, in writing, with the plan sheet it affects.", "The price, including the credit for anything removed.", "The effect on the schedule.", "Your signature before the work starts."],
      },
      {
        heading: "Keep them under control",
        list: [
          "Make selections before framing; most expensive changes come after it.",
          "Keep a running total against your budget.",
          "Watch for vague items like \"extra concrete\" with no measurement.",
        ],
      },
    ],
  },
  {
    slug: "building-in-wildfire-country",
    title: "Building a house where wildfires happen",
    description: "Ember-resistant roofs, vents and landscaping for new homes in high wildfire-risk areas.",
    updated: U,
    readMinutes: 4,
    cta: { href: "/stage/dry-in", label: "See the dry-in checklist" },
    sections: [
      {
        heading: "Embers are the main threat",
        paragraphs: ["Most homes lost in wildfires are lit by embers landing on the roof or blowing through vents, not by the fire front itself. FEMA's National Risk Index rates wildfire risk for every county."],
      },
      {
        heading: "Build it in",
        list: [
          "A Class A fire-rated roof.",
          "Vents with metal mesh no larger than 1/8 inch, or listed ember-resistant vents.",
          "Enclosed eaves and metal gutter guards.",
        ],
      },
      {
        heading: "Around the house",
        list: ["Nothing that burns within 5 feet of the walls: no bark mulch or wood fences touching the house.", "Plants spaced and trimmed out to 30 feet."],
      },
    ],
  },
];
