/**
 * Free articles for homeowners. Written for search: one clear question per guide,
 * answered in plain prose, with links into the matching part of the product.
 * Paragraphs may contain [links](/path) and **bold**.
 */

import { ownerGuides, TOPICS } from "./guides-owners";
import { moreGuides } from "./guides-more";

const U = "2026-12-12";

const baseGuides = [
  {
    slug: "pre-drywall-walkthrough-checklist",
    title: "Pre-drywall walkthrough checklist for a new home",
    description:
      "What to look at before insulation and drywall hide the framing, wiring, plumbing and ducts in your new home, why each check matters, and how to raise problems with your builder without souring the job.",
    updated: U,
    cta: { href: "/stage/framing", label: "Open the free Framing checklist" },
    sections: [
      {
        heading: "Why this is the walk that matters most",
        paragraphs: [
          "There is a window of a few days on every new house when you can see almost everything you paid for. The frame is up, the wires and pipes and ducts have been run through it, and nothing is covered yet. Then the insulation crew arrives, the drywall truck follows a day or two later, and most of what makes the house safe and comfortable disappears behind half an inch of gypsum for the next fifty years.",
          "That is why the pre-drywall walk is worth more than any other visit you make. A missing hurricane strap takes a framer two minutes to add today. A crushed duct is a five-minute fix with the wall open. Find either one after the house is painted and you are cutting holes, patching, repainting, and arguing about who pays for it. Most of the expensive surprises owners tell us about at the end of a build were sitting in plain sight during this one week.",
          "Ask your builder for the walk once the framing, electrical, plumbing and mechanical rough-in inspections have been scheduled or passed, but before insulation is delivered. If you only remember one thing from this page, make it that timing. Bring your plans, your selections list, a tape measure and a phone with plenty of storage.",
        ],
      },
      {
        heading: "Start with the frame and the plans in your hand",
        paragraphs: [
          "Walk each room with the floor plan open and confirm the simple things first: walls where they should be, door openings the right width, windows the size and height you chose. It sounds obvious, but a misread dimension or a plan revision that never reached the framer is common, and it is far easier to move a stud wall now than after the cabinets are ordered to fit it.",
          "Then look up at every opening. A window or door in a load-bearing wall needs a header across the top, carried on jack studs at each side, with full-height king studs next to those. If the plans call for a doubled 2x12 header and you see a single board, ask. The same goes for the shear walls and metal hold-downs the structural drawings mark, especially in hurricane or earthquake areas. They are easy to spot once you know they are on the plan, and easy to forget when a plumber needs the space.",
          "Check the trusses and floor joists for cuts. Engineered trusses are designed as a whole, and a single notch made to fit a duct can weaken one badly. Holes drilled through joists have allowed zones too, generally away from the top and bottom edges. Anything that looks like it was hacked to make room for something else deserves a photo and a question.",
          "Finally, look for blocking: the short pieces of lumber between studs that give you something solid to screw into later. Think about grab bars in the bathrooms, the wall-mounted TV, heavy upper cabinets, floating shelves and stair handrails. Blocking costs almost nothing now and saves you from hunting for studs that are never quite where you need them.",
        ],
      },
      {
        heading: "Electrical: count the boxes against your list",
        paragraphs: [
          "The electrical rough-in is where owners most often find that something they asked for quietly fell off the plan. Walk every room and count outlets, switches and light boxes. Check heights, especially for outlets above a kitchen counter, in a bathroom vanity wall, or behind where a TV or bed will go. Stand where the light switches are and make sure they are on the latch side of the door, where your hand naturally lands.",
          "If you paid for extra circuits, find them now. An EV charger circuit in the garage, a dedicated line for a workshop, the 240-volt circuit for a range or dryer, a separate circuit for a home office or a freezer. These are the items that are painful to add once the walls are closed. While you are looking, check that low-voltage and data cables reach the rooms where you want them, because running network cable after drywall is one of those jobs nobody enjoys.",
          "One detail worth knowing: where a wire passes through a stud close to its face, there should be a small steel nail plate over the spot, so a drywall screw or picture nail can't hit the wire later. Missing plates are a quick, cheap fix today. Our [electrical rough-in guide](/guides/electrical-rough-in-checklist) goes deeper.",
        ],
      },
      {
        heading: "Plumbing and ducts: the things you will never see again",
        paragraphs: [
          "Find each drain and supply stub-out and match it to the fixture that will sit there: sinks, toilets, the tub, the shower, the laundry box, the fridge water line, a pot filler if you chose one. Pay particular attention to the shower valve. Its height and position decide where you will stand every morning for years, and once tile goes on, moving it is a major job.",
          "For heating and cooling, look at the ducts as much as the equipment. Flexible ducts should be supported along their length, not sagging like a hammock, and not kinked or crushed where they squeeze past framing. Joints should be sealed with mastic or proper foil tape. Every room should have a supply, and the bathrooms, laundry and kitchen range hood should each have an exhaust duct that actually leaves the house rather than stopping in the attic. Our [plumbing rough-in guide](/guides/plumbing-rough-in-checklist) covers the details.",
        ],
      },
      {
        heading: "Air sealing and fire blocking",
        paragraphs: [
          "This is the part almost nobody checks, and it shows up for decades on your energy bills. Wherever a pipe, wire or duct passes through the top plate of a wall into the attic, the hole should be sealed with foam or caulk. Unsealed, each one is a small chimney pulling conditioned air out of your house. Fire blocking, which slows the spread of fire through hidden cavities where walls meet floors and ceilings, should be in place too.",
          "In the attic, look for baffles at the eaves. They hold insulation back from the soffit vents so the roof can breathe. Without them, blown insulation slumps into the vents and you get moisture problems and ice dams in cold climates. If you are building in a place with an energy code that requires a [blower door test](/guides/blower-door-test-explained), this is the stage that decides whether the house passes.",
        ],
      },
      {
        heading: "Photograph every wall before it closes",
        paragraphs: [
          "Whatever else you do, take photos. Stand in each corner of each room and photograph the opposite wall, top to bottom, so that every stud bay is on record. Name or tag the photos by room. It takes about half an hour for a whole house, and it is the most useful half hour of the build. Years from now, when you want to hang something heavy, add an outlet or find a leak, you will know exactly what is behind the drywall. Our [photo diary](/diary) keeps these sorted by room and wall.",
        ],
      },
      {
        heading: "How to raise what you find without starting a fight",
        paragraphs: [
          "You will probably find a few things. That is normal, and it doesn't mean your builder is bad. What matters is how you raise them. Write everything up the same day in one email, with a photo for each item and a short note on what you expected to see. Keep the tone neutral and specific: “The plan shows a doubled header over the dining room window, and I see a single one. Can you confirm?” works far better than a list of accusations.",
          "Ask for an answer on each item before drywall is delivered, and if the next payment is due, hold it until the open items are resolved. That isn't hostile; it's simply how construction contracts are meant to work. A good builder will thank you for catching something early, because they would rather fix it now than under warranty. When you are ready, the [walkthrough lists](/walkthrough) let you tick items off on your phone and turn anything open into a punch list your builder can see.",
        ],
      },
    ],
  },
  {
    slug: "what-to-check-at-framing",
    title: "What to check at the framing stage of a custom home",
    description:
      "A homeowner's guide to the framing stage: what happens, what the city frame inspection does and doesn't cover, and the checks worth doing yourself while the skeleton of your house is still open.",
    updated: U,
    cta: { href: "/stage/framing", label: "Use the full Framing checklist free" },
    sections: [
      {
        heading: "What happens during framing",
        paragraphs: [
          "Framing is the most satisfying stage to watch. One week you have a bare slab or foundation, and a few weeks later there is a house standing on it: floor systems, exterior and interior walls, headers over every opening, the shear walls that keep it from racking in wind, and the trusses or rafters that carry the roof. It is also one of the biggest single costs of the build, roughly a sixth of what the construction costs on average according to NAHB's cost surveys.",
          "Because it goes up so fast, framing is also where small mistakes get locked in quickly. A wall built six inches off, a window opening framed for the wrong size, a beam that is lighter than the engineer specified. None of these are hard to fix while the frame is bare. All of them get harder with every trade that follows.",
        ],
      },
      {
        heading: "What the city frame inspection covers, and what it doesn't",
        paragraphs: [
          "Most owners assume the building inspector is checking their frame for them. In a sense they are, but only against the code minimum and the approved structural plans, and usually in a short visit after the plumbing, electrical and mechanical rough-ins are in. The inspector is looking at life safety: is the structure adequate, are fire separations in place, are the stairs and egress windows right.",
          "What the inspector isn't checking is whether the house matches your contract and your choices. They won't notice that the ceiling in the great room is nine feet when you paid for ten, that a closet is smaller than drawn, or that the framer used a cheaper grade of material. That part is your job, or the job of a [private inspector](/guides/do-i-need-a-private-inspector) if you hire one.",
        ],
      },
      {
        heading: "The checks worth doing yourself",
        paragraphs: [
          "Start with a tape measure and the plans. Measure a few ceiling heights, the width of the main hallway, and the rough openings for windows and doors. Compare them with the drawings. You don't need to measure everything; you are looking for anything that has drifted, and if two or three measurements agree with the plans the rest usually do too.",
          "Look at stud spacing. Walls are normally framed at 16 or 24 inches on center, as the plans specify. Irregular spacing isn't always a problem, but a wall that looks sparse compared with the others deserves a question. While you are there, look at each window and door opening for a header across the top with jack and king studs at the sides.",
          "Find the structural pieces on the plans and then find them on site. Shear walls are usually sheathed in plywood or OSB with a dense, specific nailing pattern near the edges. Hold-downs are steel brackets bolted to the foundation at the ends of those walls. They tend to be clustered at corners and on either side of big openings like garage doors. If one is marked on the plan and missing on site, that's a question for the builder before anything else is covered.",
          "Sight down long walls and across floors. Hold your eye close to one end of a wall and look along it. Small waves are normal in lumber, but an obvious bow will show up later as a crooked line of drywall or a cabinet that won't sit flat. Look at the trusses too, and make sure none have been cut or notched on site to make room for a duct or a pipe. Trusses are engineered as a unit and a single cut can weaken one badly.",
        ],
      },
      {
        heading: "Red flags that should stop the next payment",
        paragraphs: [
          "A few things are worth raising straight away. A beam or header that is visibly smaller than the plans show. Shear-wall nailing that looks sparse, or a hold-down that was removed because it was in someone's way. Lumber that sat in standing water for days or shows patches of mold. A truss that has been cut, or a bearing wall that seems to have moved.",
          "None of these mean you have a bad builder. Framers work fast and sometimes improvise. But each one is much cheaper to fix now than later, and the simplest way to make sure it gets fixed is to ask in writing and to hold the framing draw until you have an answer. The [payments tracker](/payments) shows which checks are still open before you release a payment.",
        ],
      },
      {
        heading: "Take photos while the frame is bare",
        paragraphs: [
          "Before the sheathing, wrap and siding go on, walk the outside of the house and photograph each wall. Inside, photograph every wall from corner to corner. These pictures become your map of the house. They show where the studs, headers and blocking are, and they are the best evidence you'll have if a question ever comes up about what was built. The [photo diary](/diary) keeps them organized by room, and you can ask for a plain-English photo review of anything that looks wrong.",
        ],
      },
    ],
  },
  {
    slug: "how-to-compare-builder-bids",
    title: "How to compare custom home builder bids",
    description:
      "Why the lowest bid is so often the smallest scope, and a practical way to compare custom home builder quotes line by line: the same plans, exclusions, allowances and contract terms.",
    updated: U,
    cta: { href: "/before-you-sign", label: "Get the free Before-you-sign checklist" },
    sections: [
      {
        heading: "The lowest bid is rarely the cheapest house",
        paragraphs: [
          "When three builders send you numbers, it is natural to look at the totals and feel relief at the lowest one. Resist that for a few days. In custom home building, the low bid is very often the one that left the most out, set the smallest allowances, or assumed the easiest site conditions. The difference doesn't vanish. It comes back later as change orders and overages, after you have signed and lost the leverage of choosing someone else.",
          "Comparing bids properly takes an evening or two. It is one of the highest-value evenings of the whole project, because it's the last moment when every builder is competing for your business and willing to explain their numbers.",
        ],
      },
      {
        heading: "Make sure everyone priced the same house",
        paragraphs: [
          "Bids can only be compared if every builder priced the same drawings and the same written specification. That sounds obvious, but it is the most common reason comparisons go wrong. One builder priced the plans from last month, another assumed a standard window package, and the third filled gaps with whatever they usually build.",
          "Send each builder the same plan set, the same finish list and the same short list of questions, and ask them to price it as written. If a builder wants to suggest alternatives, ask them to price those separately as options. That keeps the base numbers comparable and still lets good builders show you where they would save money.",
        ],
      },
      {
        heading: "Ask for a breakdown, not a single number",
        paragraphs: [
          "A single total hides where the differences are. Ask each builder for costs by trade or stage: site work, foundation, framing, roofing, windows and doors, plumbing, electrical, HVAC, insulation, drywall, finishes, and the builder's own fee or overhead. Once you put these side by side, the real story usually jumps out. One builder is $40,000 lower on site work, which means they either know something about your lot or they haven't looked at it. Another has a framing number that seems too good to be true.",
          "A big gap on one line is a question, not a verdict. Ask the builder to explain it. Their answer will tell you a lot about how they work.",
        ],
      },
      {
        heading: "Read the exclusions before anything else",
        paragraphs: [
          "Most bids include a list of things they don't cover, often near the end and in small type. Common ones are permits, impact and utility connection fees, rock removal or extra excavation, final grading, the driveway, landscaping, fencing, appliances, window coverings and light fixtures. Every exclusion is money you will still spend. Before you compare totals, add the excluded items back to each bid using a realistic estimate, so you're comparing finished houses rather than partial ones.",
        ],
      },
      {
        heading: "Line up the allowances against real prices",
        paragraphs: [
          "Allowances are placeholder budgets for things you'll choose later: cabinets, countertops, tile, flooring, plumbing fixtures, lighting. They are the easiest place for a bid to look cheaper than it is. A builder who writes $4,000 for lighting when your plans realistically need $9,000 wins the comparison, and you pay the $5,000 difference later as an overage.",
          "Put each allowance next to the same line in the other bids, then check them against real prices from showrooms in your area or the ranges in our [allowance checker](/tools/allowances). If one builder's allowances are consistently lower, add the gap to their total before you decide. Then track every choice against its allowance in [Selections](/selections) once the build starts.",
        ],
      },
      {
        heading: "Compare the terms, not just the price",
        paragraphs: [
          "Two bids at the same price can be very different deals. Look at the deposit and the payment schedule, and run each through the [payment schedule check](/tools/payment-schedule) to see whether the money stays behind the work. Read how change orders are priced, including the builder's markup on them, which our [markup calculator](/tools/change-order-markup) can help you compare. Check the warranty length and what it actually covers, who carries builder's risk insurance, and who pulls the permits.",
          "Last, check the builders themselves. Look up each license and insurance certificate, call two or three recent clients, and if you can, visit a house each builder finished in the last year or two. When you have narrowed it to one, our [contract review](/contract) explains the contract in plain English and lists questions to take to a construction attorney before you sign.",
        ],
      },
    ],
  },
  {
    slug: "how-much-deposit-should-a-builder-ask-for",
    title: "How much deposit should a builder or contractor ask for?",
    description:
      "What's a fair deposit for building a house or hiring a contractor, the states that cap deposits by law (including California, Massachusetts and Maryland), what a deposit should actually pay for, and the warning signs that you're being asked for too much.",
    updated: U,
    cta: { href: "/tools/payment-schedule", label: "Check your deposit and payment schedule free" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "There's no single national rule. A handful of states cap deposits by law, mostly for home improvement work, and everywhere else the deposit is whatever you and the builder agree to in the contract. That's exactly why it's worth understanding before you sign, because the deposit is the one payment in the whole project that isn't tied to any finished work.",
          "A useful way to judge it is to ask what the deposit is for. A fair deposit covers what the builder has to spend before the first real milestone: permits, engineering, mobilizing a crew, and ordering materials that are made to order, such as windows or trusses. A deposit much larger than that is your money sitting in the builder's account before any of your house exists, and it's the payment you have the least chance of getting back if the job goes wrong.",
        ],
      },
      {
        heading: "States that cap deposits by law",
        paragraphs: [
          "**California** has the strictest rule. For home improvement contracts, a contractor can't take a down payment of more than $1,000 or 10 percent of the contract price, whichever is less, and there's no exception for special-order materials. So on a $50,000 kitchen remodel, the most a contractor can legally take up front is $1,000. After that, no payment can be more than the value of the work already done or materials already delivered. The Contractors State License Board applies the same limit to accessory dwelling units, residential solar, and rebuilding homes in declared disaster areas, including whole new homes. There's a narrow exception for contractors who carry a special blanket performance and payment bond on file with the board.",
          "**Massachusetts** limits the deposit on home improvement contracts to the greater of one-third of the total price or the actual cost of special-order or custom-made materials that have to be ordered in advance. The law covers work on existing, owner-occupied homes with one to four units.",
          "**Maryland** also caps home improvement deposits at one-third of the contract price, and a contractor can't take any payment at all before the contract is signed. Lawmakers there have proposed raising the cap to one-half more than once, so check the Maryland Home Improvement Commission's current rule before you rely on the number.",
          "Notice what these laws mostly cover: work on an existing house. A new custom home on an empty lot often falls outside them, California's disaster-rebuild rule being an exception. If you're building new, your contract is usually your only protection, which makes reading the deposit clause even more important. Your state's contractor licensing board is the place to check the current rule, because these laws change.",
        ],
      },
      {
        heading: "What's normal when no law applies",
        paragraphs: [
          "Without a legal cap, deposits vary a lot. Production builders, who sell homes in new subdivisions, often take a modest earnest-money deposit at signing, sometimes a fixed amount, sometimes a small percentage of the price, plus extra deposits for design-center upgrades. Custom builders building on your lot vary more, and on very expensive custom homes, asks of 10 to 20 percent at signing aren't unheard of.",
          "The percentage matters less than the logic behind it. A deposit that matches real early costs is reasonable at almost any size. A deposit that's much larger than the first stage of work is the warning sign, whatever the percentage. As a rough guide from NAHB's cost figures, site work and the foundation together make up less than a fifth of a typical build. If the builder wants more than that before a shovel hits the ground, it's fair to ask why.",
          "If you have a construction loan, the picture is a bit different. The bank pays the builder in draws as work is finished, and the deposit usually comes from your own money at the start. Lenders generally won't release loan money for work that isn't done, which gives you some protection on later payments but none on the deposit itself.",
        ],
      },
      {
        heading: "Ask what the deposit pays for",
        paragraphs: [
          "The simplest question is the most revealing one: what will this money be spent on? A good builder can answer in a sentence or two. Permit and plan review fees, engineering, a survey, the first month of insurance and site setup, and deposits on materials with long lead times are all legitimate. Windows and doors are the classic example; many are made to order and the supplier wants payment up front.",
          "If special-order materials are the reason for a larger deposit, ask for the supplier's quote or invoice. Some homeowners pay the supplier directly, or ask that the order be placed in their name, so the money is tied to something that exists. That's a reasonable request, and a builder with nothing to hide usually won't mind.",
        ],
      },
      {
        heading: "Warning signs",
        paragraphs: [
          "Be careful if the builder wants more than a third of the price up front, or more than your state allows. Be wary of a request for cash, a payment to a personal account rather than the business, or pressure to pay before the contract is signed. In Maryland that last one is outright illegal for home improvement work, and anywhere else it should stop you. A discount that only applies if you pay today is another classic pressure tactic.",
          "Also watch for a deposit described as “non-refundable” with no explanation of what happens if the permit is refused, the financing falls through, or the builder can't start on time. You shouldn't lose your whole deposit because of something outside your control, or because the builder didn't do their part.",
        ],
      },
      {
        heading: "How to protect the money you pay",
        paragraphs: [
          "Before you pay anything, check the builder's license and insurance with your state, which takes ten minutes. Make sure the deposit, what it covers, and how it's credited against the total price are all written in the signed contract. Pay by check or bank transfer to the business, never cash, and get a receipt.",
          "Ask what happens to the deposit if the project doesn't go ahead, and get that in writing too. Some buyers of production homes ask for the deposit to be held in escrow until closing. And after the deposit, make sure every following payment is tied to finished, inspected work, with a lien waiver each time; our guide to [construction draw schedules](/guides/construction-draw-schedule) explains how.",
          "If you already have a contract, the free [payment schedule check](/tools/payment-schedule) compares your deposit and each draw with a typical schedule and flags anything that's paying ahead of the work. The [contract review](/contract) explains the deposit and payment terms in plain English and gives you questions to take to a construction attorney before you sign.",
        ],
      },
    ],
  },
  {
    slug: "construction-draw-schedule",
    title: "How construction draws work, and when to hold a payment",
    description:
      "A plain-English guide to construction draw schedules for custom homes: how payments are tied to stages, why lien waivers and retainage matter, and the situations where pausing a draw is the right call.",
    updated: U,
    cta: { href: "/tools/payment-schedule", label: "Check your payment schedule free" },
    sections: [
      {
        heading: "What a draw is, and why the schedule matters so much",
        paragraphs: [
          "On a custom home you don't pay the builder all at once. You, or your construction lender, pay in stages called draws, each one meant to cover work that has been finished. On paper it's simple. In practice, the shape of that schedule decides how much power you have for the rest of the build.",
          "Here is why. Your leverage over a builder is the money you haven't paid yet. While the payments trail slightly behind the work, any problem gets fixed, because the builder wants the next draw. Once the payments run ahead of the work, you have nothing left to hold back. If the builder slows down, cuts a corner, or in the worst case walks away, you have already paid for a house that isn't there.",
        ],
      },
      {
        heading: "What a fair schedule looks like",
        paragraphs: [
          "A fair schedule tracks roughly what each stage costs to build. NAHB's national figures put the foundation at about a tenth of the construction cost and framing at about a sixth, with the rough-ins, insulation, drywall and finishes making up most of the rest. Your numbers will differ, but the principle holds: no single payment should be far larger than the work it pays for.",
          "Watch for schedules that front-load. A large deposit, a big payment at “framing start” rather than framing complete, or several payments tied to dates instead of milestones are all signs the money could get ahead of the house. Our free [payment schedule check](/tools/payment-schedule) compares your schedule with a typical one and flags payments that look early.",
        ],
      },
      {
        heading: "Tie each draw to work you can verify",
        paragraphs: [
          "The best schedules tie each draw to a milestone that can be checked, ideally one with a passed inspection attached: foundation poured and inspected, frame inspection passed, rough-ins passed, drywall hung, final inspection passed. Dates are a poor trigger, because a date arrives whether or not the work does.",
          "If you have a construction loan, your lender will probably send its own inspector before releasing each draw. It's useful, but understand what that visit is. The lender's inspector is confirming progress so the bank's money matches the work, usually in a quick walk-through. They aren't judging quality or checking the work against your contract. Don't let a released bank draw stop you from raising your own questions.",
        ],
      },
      {
        heading: "Lien waivers and retainage",
        paragraphs: [
          "In every US state, a subcontractor or supplier who doesn't get paid may be able to put a lien on your house, even if you paid your builder in full. It's an unpleasant surprise, and the protection is routine: collect a lien waiver with each payment, from the builder and ideally from the major subcontractors and suppliers, and final waivers at the end. Some states require specific statutory forms. Our [lien waiver guide](/lien-waivers) explains the kinds and which states have their own forms.",
          "Many contracts also hold back a small percentage of each payment, called retainage, until the punch list is finished and the certificate of occupancy is issued. Retainage is your insurance that the last 5% of the work, which is often the most tedious, actually gets done. If your contract has none, it is worth asking for.",
        ],
      },
      {
        heading: "When to pause a draw",
        paragraphs: [
          "There are four situations where holding a payment is reasonable and normal. The first is when the milestone the draw pays for isn't actually complete. The second is when an inspection failed, or passed with corrections that are still open. The third is when you found something on site that worries you and haven't had an answer yet. The fourth is when the lien waivers for the previous payment haven't arrived.",
          "Pausing isn't an accusation, and it shouldn't feel like one. Write to the builder, say exactly what you need to see, and release the payment as soon as it's resolved. A professional builder expects this; it's how construction contracts are designed to work. The [payments tracker](/payments) keeps each draw next to its stage, shows which checks are still open, and reminds you when a lien waiver is missing.",
        ],
      },
    ],
  },
];

const MONEY = new Set(["how-much-deposit-should-a-builder-ask-for", "how-to-compare-builder-bids", "construction-draw-schedule", "how-to-handle-change-orders", "cost-to-build-a-house-per-square-foot"]);

/** About 230 words a minute across every paragraph and list item. */
function readMinutes(guide) {
  const words = guide.sections
    .flatMap((section) => [...(section.paragraphs || []), ...(section.list || [])])
    .join(" ")
    .replace(/\]\([^)]+\)/g, "]")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(3, Math.round(words / 230));
}

/** Every guide, newest topics first, each tagged with a topic for the guides page. */
export const guides = [...baseGuides, ...moreGuides]
  .map((guide) => ({ topic: MONEY.has(guide.slug) ? "money" : "new", ...guide }))
  .concat(ownerGuides)
  .map((guide) => ({ ...guide, readMinutes: readMinutes(guide) }));

export { TOPICS };

export function getGuide(slug) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}
