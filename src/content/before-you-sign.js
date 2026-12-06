/**
 * Free, public checklist for comparing builder bids and reviewing the contract.
 * General US practice; state rules on licensing, deposits and liens vary.
 * Have a US licensed reviewer sign off before treating this as final.
 */

const sections = [
  {
    slug: "compare-bids",
    title: "Compare bids on the same scope",
    intro:
      "A low bid is often a smaller scope, not a better price. Bids can only be compared when every builder priced the same drawings and the same specification.",
    items: [
      {
        title: "Give every builder the same plan set and spec",
        detail:
          "Send the same drawings, the same written specification and the same list of finishes. If one builder prices from a different set, the numbers cannot be compared.",
      },
      {
        title: "Ask for a line-item breakdown, not one total",
        detail:
          "Ask for costs by trade or stage: site work, foundation, framing, roofing, windows, plumbing, electrical, HVAC, insulation, drywall, finishes. A single lump sum hides where the differences are.",
      },
      {
        title: "Read the exclusions list first",
        detail:
          "Common exclusions are permits and fees, utility connections, rock removal, grading, driveways, landscaping, appliances and window coverings. Each one is money you will still spend.",
      },
      {
        title: "Line up the allowances side by side",
        detail:
          "Allowances are placeholder budgets for items you choose later, such as cabinets, flooring, lighting and plumbing fixtures. A bid with low allowances looks cheaper but costs more by the end.",
      },
      {
        title: "Check what the builder's fee covers",
        detail:
          "Ask whether the bid is fixed price or cost-plus, what the overhead and profit percentage is, and whether supervision and site clean-up are included or billed separately.",
      },
    ],
    redFlags: [
      "One bid is far below the others with no clear reason.",
      "The builder will not give a breakdown, only a total.",
      "Allowances look much lower than what you have seen in showrooms.",
    ],
  },
  {
    slug: "check-builder",
    title: "Check the builder before you check the price",
    intro:
      "Licensing, insurance and references protect you if something goes wrong. These take an afternoon and are worth more than any discount.",
    items: [
      {
        title: "Look up the license yourself",
        detail:
          "Search your state's contractor licensing board, or your city or county if your state licenses builders locally. Confirm the name, the license type and that it is active with no open discipline.",
      },
      {
        title: "Get insurance certificates sent by the insurer",
        detail:
          "Ask for certificates of general liability and workers' compensation sent directly from the insurance agent, with you named as certificate holder. Check the dates cover your whole build.",
      },
      {
        title: "Agree who carries builder's risk insurance",
        detail:
          "Builder's risk covers the house while it is being built, for example from fire, storm or theft of materials. Decide in writing whether the builder or you will carry it.",
      },
      {
        title: "Call recent clients and visit a job site",
        detail:
          "Ask for three clients from the last two years. Ask whether the job finished on budget, how change orders were handled and whether they would hire the builder again. A tidy active site says a lot.",
      },
      {
        title: "Confirm the builder pulls the permits",
        detail:
          "The builder, not the owner, should normally pull permits in their name. A builder who asks you to pull them may be avoiding responsibility for code compliance.",
      },
    ],
    redFlags: [
      "The license is expired, in another name, or for a different trade.",
      "Insurance certificates arrive as a photo or PDF from the builder, not the insurer.",
      "You are asked to pull the permit yourself as an owner-builder.",
    ],
  },
  {
    slug: "payment-schedule",
    title: "Tie every payment to finished, inspected work",
    intro:
      "Your leverage is the money you have not paid yet. A good payment schedule keeps payments just behind the work, never ahead of it.",
    items: [
      {
        title: "Keep the deposit modest",
        detail:
          "Some states limit how much a contractor may take up front. Even where they do not, a large deposit before any work is done puts your money at risk.",
      },
      {
        title: "Link each draw to a passed inspection",
        detail:
          "For example: foundation draw after the foundation inspection passes, framing draw after the frame inspection, and so on. Avoid draws tied to calendar dates.",
      },
      {
        title: "Hold back retainage until the punch list is done",
        detail:
          "A holdback, often 5 to 10 percent, kept until the final punch list is complete and the certificate of occupancy is issued, keeps the builder motivated at the end.",
      },
      {
        title: "Collect lien waivers with every payment",
        detail:
          "Subcontractors and suppliers who are not paid can place a lien on your house. Ask for lien waivers from the builder and major subcontractors and suppliers each time you pay, and final waivers at the end. Rules vary by state.",
      },
    ],
    redFlags: [
      "A large share of the price is due before work starts.",
      "Draws are due on dates, not on completed and inspected stages.",
      "The builder refuses to provide lien waivers.",
    ],
  },
  {
    slug: "change-orders",
    title: "Set the rules for change orders now",
    intro:
      "Most budget overruns arrive as change orders. Agree how they work before the first one appears, when you still have choices.",
    items: [
      {
        title: "Every change in writing, priced, and signed before work",
        detail:
          "The contract should say no extra work is paid unless there is a signed change order with the price and the effect on the schedule, agreed before the work is done.",
      },
      {
        title: "Fix the markup on changes",
        detail:
          "Agree the percentage the builder adds to changes for overhead and profit, so each change is priced the same way.",
      },
      {
        title: "Define what happens when an allowance runs over",
        detail:
          "If you choose a more expensive cabinet than the allowance, you should pay the difference plus the agreed markup, not a new negotiated price.",
      },
    ],
    redFlags: [
      "Verbal approvals are said to be fine.",
      "Changes are priced only after the work is finished.",
    ],
  },
  {
    slug: "schedule-access",
    title: "Agree the schedule and your access to the site",
    intro:
      "You need to see the work before it is covered. Put your right to walk the site, with your own inspector if you choose, into the contract.",
    items: [
      {
        title: "Write down start and completion dates",
        detail:
          "Include what counts as an allowed delay, such as weather or your own late selections, and how the builder will tell you about it.",
      },
      {
        title: "Secure your right to walk the site",
        detail:
          "Agree that you, and an inspector you hire, may walk the site at key points, especially before insulation and drywall, with reasonable notice.",
      },
      {
        title: "Agree a regular update",
        detail:
          "A short weekly update with photos and the coming week's work is normal and avoids surprises.",
      },
    ],
    redFlags: [
      "The contract has no completion date.",
      "You are told owners are not allowed on site.",
    ],
  },
  {
    slug: "warranty-closeout",
    title: "Know what you get at the end",
    intro: "Decide now what handover looks like, so the last payment buys a finished house.",
    items: [
      {
        title: "Get the warranty terms in writing",
        detail:
          "Many builders offer one year on workmanship and materials, two years on major systems and ten years on structure. Ask exactly what is covered, for how long and who you call.",
      },
      {
        title: "List the closeout documents",
        detail:
          "Final inspection sign-off and certificate of occupancy, final lien waivers, warranties and manuals for equipment, and any test results such as a blower-door test.",
      },
    ],
    redFlags: ["The warranty is verbal only.", "Final payment is due before the certificate of occupancy."],
  },
];

export const BYS_SLUG = "before-you-sign";

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export const beforeYouSign = sections.map((section) => ({
  ...section,
  items: section.items.map((item) => ({ ...item, slug: slugify(item.title) })),
}));

export function isBysItem(sectionSlug, itemSlug) {
  const section = beforeYouSign.find((entry) => entry.slug === sectionSlug);
  return Boolean(section && section.items.some((item) => item.slug === itemSlug));
}
