/**
 * Guides for renovations, additions, buyers of production homes, and money questions.
 * Rules cited: EPA Renovation, Repair and Painting Rule (40 CFR 745 Subpart E); FEMA substantial
 * improvement (44 CFR 59.1); 2021 IRC R314.2.2 and R315.2.2 (alarms in alterations).
 */

const U = "2026-12-07";

export const ownerGuides = [
  {
    slug: "lead-paint-rules-renovating-old-house",
    topic: "renovation",
    title: "Renovating a house built before 1978: the lead paint rules",
    description: "What the EPA lead-safe rule requires from your contractor, the 6 and 20 square foot thresholds, the banned methods, and what to check on site.",
    updated: U,
    readMinutes: 6,
    cta: { href: "/project", label: "Add your house and get the lead-safe checks" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "If your house was built before 1978 and a contractor is paid to sand, cut, scrape or demolish painted surfaces, federal law requires a lead-safe certified firm, with a certified renovator directing the work. The rule is the EPA Renovation, Repair and Painting (RRP) Rule. Some states run their own version with the same core requirements.",
          "Lead dust is invisible and harms young children and pregnant women. The rule exists because ordinary demolition spreads it through the whole house.",
        ],
      },
      {
        heading: "When the rule applies",
        list: [
          "Housing built before 1978, unless it has been tested and found lead-free.",
          "Disturbing more than 6 square feet of painted surface per room inside, or more than 20 square feet outside.",
          "Any window replacement, whatever the size.",
          "Paid work by a contractor, landlord or property manager. Homeowners working on their own home are not covered, but the same methods protect your family.",
        ],
      },
      {
        heading: "What the contractor must do",
        list: [
          "Be an EPA (or state) certified firm, and assign a certified renovator to the job.",
          "Give you the EPA “Renovate Right” pamphlet before work starts.",
          "Seal the work area with plastic sheeting, cover the floor, and close off the HVAC vents in it.",
          "Clean up with HEPA vacuums and wet wiping, then verify the cleaning at the end.",
          "Keep records showing the rule was followed.",
        ],
      },
      {
        heading: "Methods that are not allowed",
        list: [
          "Open-flame burning or torching of painted surfaces.",
          "Power sanding, grinding or planing without a HEPA-filtered shroud.",
          "Heat guns at 1,100 °F or more.",
        ],
      },
      {
        heading: "What to check on site",
        paragraphs: [
          "Ask for the firm's certification number and look it up on the EPA's lead-safe firm locator before you sign. On the first day, look for plastic on the floor and sealing the doorways, and covered vents. If you see dry sanding of old paint, or dust drifting into rooms you live in, stop the work and ask.",
        ],
      },
    ],
  },
  {
    slug: "renovation-hidden-damage-contingency",
    topic: "renovation",
    title: "Hidden damage in a renovation: how much to set aside, and what the contract should say",
    description: "Rot, old wiring and termite damage show up once walls open. How to budget a contingency and write the contract so surprises are priced before they are fixed.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/contract", label: "Check your contract for a hidden-conditions clause" },
    sections: [
      {
        heading: "Why renovations go over budget",
        paragraphs: [
          "A new house starts with nothing hidden. A renovation starts by opening walls, floors and ceilings that nobody has seen in decades. Rot behind a shower, a sagging joist, termite damage, ungrounded wiring or old galvanized pipe are common finds, and they have to be fixed before the new work goes in.",
        ],
      },
      {
        heading: "How much to set aside",
        paragraphs: [
          "Many owners keep 10 to 20 percent of the renovation budget as a contingency, toward the high end for older houses, wet rooms such as bathrooms, and any work that opens exterior walls. On a $120,000 renovation that is $12,000 to $24,000 you plan not to spend, but can.",
        ],
      },
      {
        heading: "What the contract should say",
        list: [
          "A concealed or unforeseen conditions clause: when hidden damage is found, work on that item stops and you are told.",
          "You see it, with photos, before it is covered again.",
          "You get a written price, and you sign it as a change order, before the extra work is done.",
          "No open-ended “time and materials” for hidden work without a cap you agreed.",
        ],
      },
      {
        heading: "Before demolition",
        paragraphs: [
          "Photograph every room in the work area so the existing condition is on record. Test for asbestos in old materials that will be removed, and for lead paint if the house was built before 1978. Ask the contractor what they expect to find, based on the age of the house; a good one will already have a list.",
        ],
      },
    ],
  },
  {
    slug: "living-in-house-during-renovation",
    topic: "renovation",
    title: "Living in your house during a renovation: dust, water, power and safety",
    description: "How to keep construction dust out of the rooms you use, plan water and power shutoffs, and keep smoke and CO alarms working while the house is torn up.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/project", label: "Set up your renovation" },
    sections: [
      {
        heading: "The dust problem",
        paragraphs: [
          "Construction dust travels through the heating and cooling system to every room. Most of it can be stopped, but only if the contractor sets up for it on the first day, before demolition.",
        ],
        list: [
          "Plastic dust walls with zip doors between the work area and the rest of the house.",
          "Supply and return grilles in the work area sealed, and the furnace filter changed often while work goes on.",
          "Floor protection on the path the crew walks through the house.",
          "A cleanup at the end of each day.",
        ],
      },
      {
        heading: "Water, power and the kitchen",
        paragraphs: [
          "Agree in writing how much notice you get before the water or power is off, and for how long. If the kitchen is being redone, set up a temporary one with a microwave, a hot plate and a utility sink, and ask which weeks you will be without it.",
        ],
      },
      {
        heading: "Safety while you live there",
        list: [
          "Smoke and carbon monoxide alarms stay working through the job; covers come off at the end of each day.",
          "Exits are never blocked by materials or tools.",
          "Children and pets are kept out of the work area, especially in a pre-1978 house where lead dust is a risk.",
          "When the work needs a permit, the code expects smoke and CO alarms to be brought up to current rules before the final inspection (2021 IRC R314.2.2 and R315.2.2).",
        ],
      },
    ],
  },
  {
    slug: "kitchen-remodel-checklist",
    topic: "renovation",
    title: "Kitchen remodel checklist: what to check at each stage",
    description: "A stage-by-stage kitchen remodel checklist for homeowners: decisions before demolition, plumbing and electrical rough-in, cabinets, countertops and the final walkthrough.",
    updated: U,
    readMinutes: 6,
    cta: { href: "/project", label: "Get your kitchen checklist" },
    sections: [
      {
        heading: "Decide before demolition",
        list: [
          "Appliance models and sizes, gas or electric: they set outlet, gas and vent locations.",
          "Cabinet layout: it sets where the sink drain, water lines and outlets go. Cabinets often take 6 to 10 weeks to arrive.",
          "The range hood and where it vents. It must vent outside, not into the attic or a wall cavity.",
          "Every allowance in the contract, written next to what you have chosen.",
        ],
      },
      {
        heading: "Rough-in, while the walls are open",
        list: [
          "Outlets every few feet along the counter, on GFCI protection, and dedicated circuits for the appliances that need them.",
          "The sink drain and water lines where the cabinet plan puts the sink, with a pressure test before the walls close.",
          "Blocking in the walls for upper cabinets and any heavy shelves.",
          "Photographs of every open wall, tagged by wall, before insulation and drywall.",
        ],
      },
      {
        heading: "Cabinets and countertops",
        list: [
          "Cabinets level and shimmed, fastened into studs, doors aligned.",
          "Countertops templated after the cabinets are set, not before.",
          "Seams where you agreed, with no lifting or gaps.",
        ],
      },
      {
        heading: "Before the final payment",
        paragraphs: [
          "Run every appliance, faucet and the dishwasher through a cycle; check under the sink with a flashlight. Make a written punch list and hold back the last payment until it is done, with a lien waiver for the payment.",
        ],
      },
    ],
  },
  {
    slug: "home-addition-checklist",
    topic: "addition",
    title: "Home addition checklist: joining new work to the old house",
    description: "Where additions go wrong and what to check: the new foundation next to the old one, opening the existing wall, floor heights, and flashing where old and new roofs meet.",
    updated: U,
    readMinutes: 6,
    cta: { href: "/project", label: "Set up your addition" },
    sections: [
      {
        heading: "Why the joints matter",
        paragraphs: [
          "An addition is a small new house built against an old one. Most of its problems are at the joints: where the foundations meet, where the wall was opened, where the floors line up, and where the roofs meet.",
        ],
      },
      {
        heading: "Foundation",
        list: [
          "The new footing goes below the frost line on undisturbed soil, like any new footing.",
          "Digging beside the house must not undermine the existing footing. Soil should not be removed from under it.",
          "The connection is built as the engineer drew it: steel dowels drilled and epoxied into the old foundation, or a joint left free to move.",
        ],
      },
      {
        heading: "Opening the existing wall",
        list: [
          "Temporary support walls go in before a load-bearing wall comes out.",
          "The new beam is the size and type on the plans, and it bears on posts that carry the load down to the foundation.",
          "New cracks or sticking doors in the old house after the wall is opened are a reason to stop and ask.",
        ],
      },
      {
        heading: "Floors and roof",
        list: [
          "Finished floors meet flush at the opening, unless a step is on the plans.",
          "Where the new roof meets an old wall: step flashing and counterflashing tucked behind the existing siding, not caulk alone.",
          "Where roofs meet: the new underlayment runs under the old roofing so water runs out, not in.",
          "The gap between old and new framing is air-sealed before insulation.",
        ],
      },
    ],
  },
  {
    slug: "can-my-house-take-a-second-story",
    topic: "addition",
    title: "Can my house take a second story? What an engineer checks",
    description: "Before you add a story: what a structural engineer looks at in the existing foundation and walls, what usually needs strengthening, and the questions to ask.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/project", label: "Set up a second-story addition" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Sometimes, but not without an engineer. A second story adds the weight of a floor, walls, a roof, people and furniture, plus snow in cold places, to a house that was designed to carry only a roof. A structural engineer checks whether the existing structure can carry it and designs what must be added.",
        ],
      },
      {
        heading: "What the engineer looks at",
        list: [
          "The foundation and footings: their size and depth, and the soil they sit on.",
          "The walls and posts that will carry the new floor, and the path the load takes down to the footings.",
          "The existing ceiling joists, which usually were not sized to be a floor.",
          "Bracing against wind and, in earthquake areas, the hold-downs and shear walls the new height needs.",
        ],
      },
      {
        heading: "What often has to be added",
        list: [
          "New floor joists or a new floor system over the old ceiling.",
          "New beams and posts, sometimes with new footings under them.",
          "Strengthened or new shear walls and hold-downs.",
        ],
      },
      {
        heading: "What to ask for",
        paragraphs: [
          "Ask for the engineer's report on the existing house, and stamped plans that show any strengthening. On site, check that the new posts, beams and footings are built before the new floor goes on. Plan for the house to be partly open to the weather during the job, and ask how the roof will be kept dry in between.",
        ],
      },
    ],
  },
  {
    slug: "buying-new-construction-from-builder-inspections",
    topic: "buyer",
    title: "Buying a new home from a builder: the inspections you should insist on",
    description: "Production builders limit site access. How to get your own inspector in before drywall and before closing, what to put in the purchase agreement, and how to run the walkthroughs.",
    updated: U,
    readMinutes: 6,
    cta: { href: "/project", label: "Set up your new home purchase" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "The city inspects for minimum code at a few fixed points. That is not the same as someone checking the house for you. Get the right to bring your own licensed inspector into the purchase agreement before you sign, and use it before drywall and before closing.",
        ],
      },
      {
        heading: "Put it in the purchase agreement",
        list: [
          "Access for you and a licensed home inspector at least before drywall and before closing, with a stated amount of notice.",
          "The builder's warranty document attached, with the terms for workmanship, systems and structure.",
          "Every design-center upgrade listed with its price, the deposit, and the date it becomes final.",
          "The completion date, and what happens if it slips.",
        ],
      },
      {
        heading: "The three walkthroughs",
        list: [
          "Pre-drywall: framing, wiring, plumbing, ducts and insulation are all visible. Photograph every wall and ceiling. This is the most useful inspection on a new home.",
          "Before closing: walk with painter's tape and your inspector a few days before closing, so there is time to fix things. Get a signed punch list.",
          "At 11 months: walk the house again before the one-year workmanship warranty ends, and send one written list.",
        ],
      },
      {
        heading: "What a pre-drywall inspection costs",
        paragraphs: [
          "A single pre-drywall inspection usually costs a few hundred dollars, and a three-phase program (before the foundation pour, before drywall, and final) usually runs from about $1,200 to $2,500. It is small next to the cost of opening finished walls later.",
        ],
      },
    ],
  },
  {
    slug: "lien-waivers-explained",
    topic: "money",
    title: "Lien waivers explained: conditional vs unconditional",
    description: "Why a paid builder can still leave you with a lien, how conditional and unconditional waivers work with each payment, and who to collect them from.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/payments", label: "Track waivers with each payment" },
    sections: [
      {
        heading: "Why you need them",
        paragraphs: [
          "In every US state, subcontractors and suppliers who worked on your house can file a lien against it if they are not paid, even if you paid your builder in full. A lien waiver is their written statement that they have been paid and give up that right for the amount covered.",
        ],
      },
      {
        heading: "Conditional and unconditional",
        list: [
          "Conditional waiver: “I give up my lien rights for this amount once this payment clears.” Collect it before you pay.",
          "Unconditional waiver: “I have been paid this amount and give up my lien rights for it.” Collect it after the payment clears.",
          "Progress waivers cover one payment; final waivers cover the whole job. Get final, unconditional waivers before the last payment is released.",
        ],
      },
      {
        heading: "Who to collect them from",
        paragraphs: [
          "From the builder, and from each major subcontractor and supplier for the work that payment covers: typically the framer, plumber, electrician, HVAC contractor, roofer and the lumber yard. Some states require specific statutory waiver forms, including California and Texas, so use your state's form where one exists.",
        ],
      },
      {
        heading: "Make it routine",
        paragraphs: [
          "Write it into the contract: each draw is paid only against conditional waivers for that draw, and unconditional waivers for the previous one. A builder who pays their trades on time will not object.",
        ],
      },
    ],
  },
  {
    slug: "eleven-month-warranty-walkthrough",
    topic: "money",
    title: "The 11-month warranty walkthrough: what to check before year one ends",
    description: "Most builders cover workmanship for a year. What to inspect at month 11, how to send the list, and the typical 1, 2 and 10-year warranty terms.",
    updated: U,
    readMinutes: 5,
    cta: { href: "/warranty", label: "Open the warranty checklist" },
    sections: [
      {
        heading: "Why month 11",
        paragraphs: [
          "Many builder warranties cover workmanship and materials for one year, plumbing, electrical and HVAC systems for two, and major structural defects for ten. After a full year of heating and cooling, a house shows its settling cracks, sticking doors and leaks. Month 11 gives you time to list them and send them before the first year ends.",
        ],
      },
      {
        heading: "What to look at",
        list: [
          "Drywall cracks at door and window corners, and nail pops.",
          "Doors that stick or no longer latch; floors that squeak or dip.",
          "Stains under bathrooms and at roof valleys; cracked caulk and grout around tubs and showers.",
          "Gutters and grading carrying water away from the house.",
          "Every room heating and cooling evenly; every outlet working; GFCI and AFCI breakers tripping and resetting.",
        ],
      },
      {
        heading: "How to send the list",
        paragraphs: [
          "Send one numbered list with a photo of each item and the room it is in, by email or the method the warranty names, before the warranty period ends. Keep a copy, and ask for a date for each repair. Your warranty document sets the real terms and deadlines.",
        ],
      },
    ],
  },
];

export const TOPICS = [
  { id: "new", label: "Building a new house" },
  { id: "buyer", label: "Buying from a builder" },
  { id: "renovation", label: "Renovating" },
  { id: "addition", label: "Adding on" },
  { id: "money", label: "Contracts, money and warranty" },
];
