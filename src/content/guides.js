/**
 * Free articles for homeowners. Written for search: one clear question per guide,
 * plain answers, and a link into the matching part of the product.
 */

import { ownerGuides, TOPICS } from "./guides-owners";
import { moreGuides } from "./guides-more";

const baseGuides = [
  {
    slug: "pre-drywall-walkthrough-checklist",
    title: "Pre-drywall walkthrough checklist for a new home",
    description:
      "What to check before insulation and drywall cover the framing, wiring, plumbing and ducts in your new home, and how to raise problems with your builder.",
    updated: "2026-12-06",
    readMinutes: 7,
    cta: { href: "/stage/framing", label: "Open the free Framing checklist" },
    sections: [
      {
        heading: "Why the pre-drywall walk matters most",
        paragraphs: [
          "Before drywall goes up you can see the structure, the wiring, the plumbing and the ducts of your house. A week later most of it is hidden for good. Fixing a missing strap or a crushed duct now takes minutes; finding it after the walls are finished means cutting them open.",
          "Ask your builder for a walkthrough after the framing, rough-in and insulation inspections are scheduled or passed, but before insulation or drywall is delivered. Bring your plans, a phone for photos and a tape measure.",
        ],
      },
      {
        heading: "Structure and framing",
        list: [
          "Wall locations, door and window openings match the plans.",
          "Headers sit over every opening, with jack and king studs on each side.",
          "Shear walls and hold-downs are where the plans mark them, with the nailing pattern shown.",
          "Trusses and joists are not cut, notched or drilled outside the allowed zones.",
          "Blocking is in place for grab bars, TV mounts, cabinets, shelving and handrails.",
        ],
      },
      {
        heading: "Electrical",
        list: [
          "Outlets, switches and light boxes are where you asked for them, at the right heights.",
          "Extra circuits you paid for are there: EV charger, workshop, kitchen appliances.",
          "Low-voltage and data cable runs to the rooms you need them.",
          "Steel nail plates protect wires that pass close to the face of studs.",
        ],
      },
      {
        heading: "Plumbing and HVAC",
        list: [
          "Drain and supply lines are in the right places for sinks, showers, tub and laundry.",
          "Shower valves are at a comfortable height and centered where you want them.",
          "Ducts are supported, sealed at joints and not kinked or crushed.",
          "Every room has a supply register; bathrooms and the kitchen have exhaust ducts going outside.",
        ],
      },
      {
        heading: "Air sealing and fire blocking",
        list: [
          "Gaps around pipes, wires and ducts through top plates are sealed.",
          "Fire blocking is in place where walls meet floors and ceilings.",
          "Attic baffles are installed at the eaves before insulation.",
        ],
      },
      {
        heading: "How to raise what you find",
        paragraphs: [
          "Photograph every wall from corner to corner so you have a record of what is behind the drywall. Write down anything that does not match the plans and send it to your builder in one email the same day, with photos. Ask for a reply on each item before drywall is delivered, and hold the next payment until the open items are answered.",
        ],
      },
    ],
  },
  {
    slug: "what-to-check-at-framing",
    title: "What to check at the framing stage of a custom home",
    description:
      "A homeowner's guide to the framing stage: what happens, what the framing inspection covers, and the checks worth doing yourself while the frame is open.",
    updated: "2026-12-06",
    readMinutes: 6,
    cta: { href: "/stage/framing", label: "Use the full Framing checklist free" },
    sections: [
      {
        heading: "What happens during framing",
        paragraphs: [
          "Framing builds the skeleton of the house: the floor system, exterior and interior walls, headers over openings, shear walls, and the roof structure. On a typical custom home it takes a few weeks. It is also one of the largest single costs of the build, about a sixth of construction cost on average.",
        ],
      },
      {
        heading: "What the city frame inspection covers",
        paragraphs: [
          "The building inspector checks the frame against the code minimum and the approved plans, usually after plumbing, electrical and HVAC rough-ins are in. The visit is short and focused on life safety. It does not check whether the house matches every choice in your contract, or whether the work is neat and straight.",
        ],
      },
      {
        heading: "Checks worth doing yourself",
        list: [
          "Measure a few wall heights and window openings against the plans.",
          "Check stud spacing (usually 16 or 24 inches on center, as drawn).",
          "Look for headers, king studs and jack studs at every opening.",
          "Find the shear walls and hold-downs the plans call for.",
          "Sight along long walls and floors for obvious bows or dips.",
          "Make sure trusses have not been cut or altered on site.",
        ],
      },
      {
        heading: "Red flags",
        list: [
          "A beam or header is smaller than the plans show.",
          "Shear-wall nailing looks sparse, or a hold-down was removed to make room for something else.",
          "Lumber has been sitting in standing water or shows mold.",
        ],
        paragraphs: ["If you see any of these, ask before the next payment and before the walls are covered."],
      },
    ],
  },
  {
    slug: "how-to-compare-builder-bids",
    title: "How to compare custom home builder bids",
    description:
      "Why the lowest bid is often the smallest scope, and a step-by-step way to compare custom home builder quotes: line items, exclusions, allowances and terms.",
    updated: "2026-12-06",
    readMinutes: 6,
    cta: { href: "/before-you-sign", label: "Get the free Before-you-sign checklist" },
    sections: [
      {
        heading: "Start with the same plans and specification",
        paragraphs: [
          "Bids can only be compared when every builder priced the same drawings and the same written specification. Send each builder the same plan set, the same finish list and the same list of questions, and ask them to price it as written.",
        ],
      },
      {
        heading: "Ask for a breakdown, not a single number",
        paragraphs: [
          "A total price hides where the differences are. Ask for costs by trade or stage: site work, foundation, framing, roofing, windows, plumbing, electrical, HVAC, insulation, drywall and finishes, plus the builder's fee.",
        ],
      },
      {
        heading: "Read the exclusions first",
        list: [
          "Permits, impact and utility fees",
          "Rock removal, extra excavation and grading",
          "Driveway, landscaping and fencing",
          "Appliances, window coverings and lighting fixtures",
        ],
        paragraphs: ["Every exclusion is money you will still spend, so add it back before you compare totals."],
      },
      {
        heading: "Line up the allowances",
        paragraphs: [
          "Allowances are placeholder budgets for things you choose later, like cabinets, flooring and fixtures. A bid with low allowances looks cheaper but costs more by the end. Compare each allowance against real prices from showrooms in your area.",
        ],
      },
      {
        heading: "Compare the terms, not just the price",
        list: [
          "Deposit size and payment schedule",
          "How change orders are priced and approved",
          "Warranty length and what it covers",
          "Who carries builder's risk insurance and who pulls permits",
        ],
      },
    ],
  },
  {
    slug: "construction-draw-schedule",
    title: "How construction draws work, and when to hold a payment",
    description:
      "A plain-English guide to construction draw schedules for custom homes: how payments are tied to stages, lien waivers, retainage, and the red flags that mean you should pause a draw.",
    updated: "2026-12-06",
    readMinutes: 5,
    cta: { href: "/pricing", label: "Track your draws against each stage" },
    sections: [
      {
        heading: "What a draw is",
        paragraphs: [
          "On a custom home you, or your construction lender, pay the builder in stages called draws. Each draw is meant to cover work that is finished. Your leverage is the money you have not paid yet, so the schedule should keep payments just behind the work, never ahead of it.",
        ],
      },
      {
        heading: "Tie each draw to finished, inspected work",
        paragraphs: [
          "A good schedule links draws to milestones that can be checked, such as a passed foundation inspection or a passed frame inspection, rather than to dates. Many lenders send their own inspector before releasing a draw, but that visit only confirms progress, not quality.",
        ],
      },
      {
        heading: "Lien waivers and retainage",
        paragraphs: [
          "If a subcontractor or supplier is not paid, they may be able to place a lien on your house. Ask for lien waivers with each payment, and final waivers at the end. Rules vary by state. Many contracts also hold back a small percentage, called retainage, until the punch list is finished and the certificate of occupancy is issued.",
        ],
      },
      {
        heading: "When to pause a draw",
        list: [
          "The milestone the draw pays for is not actually complete.",
          "An inspection failed or passed with corrections that are still open.",
          "You found a red flag on site and have not had an answer.",
          "Lien waivers for the previous draw have not arrived.",
        ],
        paragraphs: ["Pausing is not an accusation. Ask in writing, say what you need to see, and release the payment when it is resolved."],
      },
    ],
  },
];

const MONEY = new Set(["how-to-compare-builder-bids", "construction-draw-schedule", "how-to-handle-change-orders", "cost-to-build-a-house-per-square-foot"]);

/** Every guide, newest topics first, each tagged with a topic for the guides page. */
export const guides = [...baseGuides, ...moreGuides]
  .map((guide) => ({ topic: MONEY.has(guide.slug) ? "money" : "new", ...guide }))
  .concat(ownerGuides);

export { TOPICS };

export function getGuide(slug) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}
