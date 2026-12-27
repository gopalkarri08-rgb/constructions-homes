/**
 * Free articles for homeowners. Written for search: one clear question per guide,
 * answered in plain prose, with links into the matching part of the product.
 * Paragraphs may contain [links](/path) and **bold**.
 */

import { ownerGuides, TOPICS } from "./guides-owners";
import { moreGuides } from "./guides-more";
import { guideExtras } from "./guides-aeo";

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
    slug: "builder-deposit-new-construction",
    topic: "buyer",
    title: "Builder deposit on new construction: how much it is, when it's refundable, and how to protect it",
    seoTitle: "Builder Deposit on New Construction: Is It Refundable?",
    description:
      "What the deposit on a new construction home actually covers, why builders set it differently from a resale offer, when you can get it back, and the questions to settle before you hand over a cheque.",
    metaDescription:
      "How much builders ask as a deposit on a new construction home, the difference between earnest money and upgrade deposits, when it's refundable, and how to keep it safe.",
    updated: "2026-12-16",
    published: "2026-12-16",
    answer:
      "Most builders ask for an earnest money deposit when you sign, either a flat amount such as $5,000 or $10,000 or a percentage of the base price, plus separate deposits for design upgrades. Earnest money is usually credited at closing and may be refundable if your financing falls through, but upgrade deposits often aren't. The contract decides, so read it before you pay.",
    cta: { href: "/guides/buying-new-construction-from-builder-inspections", label: "Read: the inspections to insist on when buying new" },
    sections: [
      {
        heading: "Why buying new feels different from the start",
        paragraphs: [
          "If you've bought a resale home before, you'll remember earnest money as part of the negotiation. You offered a deposit, the seller weighed it against other offers, and an agent or title company held it until closing. Buying a house that hasn't been built yet works differently, and the deposit is usually the first place people notice.",
          "With a production builder, the deposit is normally set by the builder, not negotiated. Homes and lots tend to be sold first come, first served, so there's little room to win by offering more. What you're really doing is paying to take a lot or a floor plan off the market while the builder commits time and money to your house. That's a reasonable thing for a builder to want, but it also means the money is at risk for longer than in a resale, so it's worth understanding exactly where it goes.",
        ],
      },
      {
        heading: "How much builders usually ask",
        paragraphs: [
          "There's no standard number. Some builders ask for a flat amount, such as $5,000 or $10,000, whatever the price of the home. Others ask for a percentage of the base price, sometimes plus a percentage of the upgrades you choose. In resale deals the earnest money is commonly around 1 to 3 percent of the price, and builder deposits can be in that range or higher, especially in busy markets or on homes with a lot of customisation.",
          "On top of the earnest money, expect a second kind of deposit for design-centre upgrades: the better cabinets, the extra outlets, the upgraded flooring. Builders often want some or all of the upgrade cost paid up front, and the logic is easy to follow. If you walk away from a house with your particular choices in it, the builder has to sell a home someone else may not want. That's also why upgrade deposits are the part most likely to be non-refundable.",
        ],
      },
      {
        heading: "When the deposit is refundable, and when it isn't",
        paragraphs: [
          "Everything depends on the purchase agreement, which in new construction is usually the builder's own contract rather than a standard form. Many builder contracts let you get your earnest money back if you act in good faith and your financing falls through, but some say the deposit becomes non-refundable once you finalise your selections or once construction reaches a certain point. Upgrade deposits are often non-refundable from the day you pay them.",
          "The situations to look for in the contract are simple. What happens if your loan is denied? What happens if the appraisal comes in below the price? What happens if the builder is months late, or can't deliver the home at all? If the answer to any of those is that the builder keeps your money, you want to know now, not after a bank says no.",
          "If something in the contract is unclear, ask the builder's sales representative to explain it in writing. A verbal \"don't worry, you'd get that back\" isn't worth much if the written agreement says otherwise.",
        ],
      },
      {
        heading: "Who holds the money matters more than people think",
        paragraphs: [
          "In a resale purchase, earnest money normally sits with a neutral escrow agent, such as a title company, until closing. With new construction the builder often holds the deposit itself, and sometimes uses it. If the builder runs into financial trouble before your house is finished, money held in a neutral escrow account is far easier to recover than money that has already been spent on lumber.",
          "A few states step in here. In Florida, builders and developers who sell ten or more one- or two-family homes a year must tell buyers, in a conspicuous notice in the contract, that they have the right to have deposits of up to 10 percent of the price placed in escrow, unless the buyer waives that right in writing. Maryland requires builders in certain situations to protect consumer deposits with an escrow account, a surety bond or a letter of credit. In Texas, the standard new home contracts published by the Texas Real Estate Commission send earnest money to an escrow agent, though many large builders use their own contract forms instead.",
          "Wherever you are, it's fair to ask the builder whether your deposit will be held in escrow or by the company, and to request escrow if it isn't. Some builders will agree, especially for larger amounts.",
        ],
      },
      {
        heading: "How to protect your deposit before you sign",
        paragraphs: [
          "Start with the builder. Look up its history, read reviews from people who closed in the last year or two, and check for complaints with your state's attorney general or contractor licensing board. A builder that has delivered hundreds of homes on time is a different risk from a new company selling its first subdivision.",
          "Then get the money terms in writing: the exact deposit amount, who holds it, what it's credited against at closing, and each situation in which it's refunded. Keep upgrade deposits limited to options that actually have to be ordered early, and ask for an itemised receipt for every payment. Pay by cheque or bank transfer to the company, never in cash, and keep every receipt in one place.",
          "Finally, don't let the deposit pull you into signing before you're ready. If the contract restricts your right to bring in your own inspector, or gives you no way out if the builder is badly late, those are bigger problems than the deposit itself. Our guide to [the inspections to insist on when buying new](/guides/buying-new-construction-from-builder-inspections) covers what to put in the purchase agreement, and if you're building a custom home on your own lot instead, see [how much deposit a builder should ask for](/guides/how-much-deposit-should-a-builder-ask-for), where some states set legal limits.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the deposit on a new construction home refundable?",
        a: "Sometimes. Earnest money is often refundable if you act in good faith and your financing falls through, but many builder contracts make it non-refundable after you finalise selections or once construction reaches a set point. Upgrade deposits are frequently non-refundable from the start. The builder's purchase agreement decides, so read the refund terms before you pay.",
      },
      {
        q: "Does the builder deposit count toward my down payment?",
        a: "In most cases, yes. Earnest money and upgrade deposits are normally credited to you at closing and reduce the cash you need to bring. Check that the contract says so explicitly, and keep receipts for every payment so the credit is easy to confirm on your closing statement.",
      },
      {
        q: "Can I ask the builder to put my deposit in escrow?",
        a: "Yes, and it's a reasonable request. Money held by a neutral escrow agent is much easier to recover if the builder gets into financial trouble. In Florida, builders who sell ten or more homes a year must offer to escrow deposits of up to 10 percent of the price unless you waive it in writing.",
      },
      {
        q: "Why do builders want upgrade money up front?",
        a: "Because upgrades are personal. If a buyer walks away from a house with their particular cabinets, colours and options, the builder may struggle to sell it. Paying for upgrades early protects the builder against that risk, which is also why those deposits are the hardest to get back.",
      },
    ],
  },
  {
    slug: "how-much-deposit-should-a-builder-ask-for",
    title: "How much deposit should you pay to build a house?",
    description:
      "What a fair deposit looks like when you hire a builder for a new house or a contractor for a renovation, the six states we found that cap deposits by law, and the warning signs that you're being asked for too much.",
    updated: "2026-12-27",
    published: U,
    cta: { href: "/tools/payment-schedule", label: "Check your deposit and payment schedule free" },
    sections: [
      {
        heading: "What a deposit is for",
        paragraphs: [
          "There's no single national rule. Some states cap deposits by law, mostly for home improvement work, and everywhere else the deposit is whatever you and the builder agree to in the contract. That's exactly why it's worth understanding before you sign, because the deposit is the one payment in the whole project that isn't tied to any finished work.",
          "A useful way to judge it is to ask what the deposit is for. A fair deposit covers what the builder has to spend before the first real milestone: permits, engineering, mobilizing a crew, and ordering materials that are made to order, such as windows or trusses. A deposit much larger than that is your money sitting in the builder's account before any of your house exists, and it's the payment you have the least chance of getting back if the job goes wrong.",
        ],
      },
      {
        heading: "How much deposit to build a house",
        paragraphs: [
          "For a custom home on your own lot, compare the deposit with what the first stages of the build cost. In NAHB's cost figures, the foundation is about 10.5 percent of construction cost and framing is about 16.6 percent. On a house that costs $400,000 to build, that's roughly $42,000 for the foundation and $66,000 for the frame.",
          "Now put a deposit next to those numbers. A builder who asks for $20,000 and can show you it covers the permits, the engineering and a window order is asking for money that will be spent before the foundation is in. A builder who asks for $120,000 at signing wants more than the foundation and the whole frame cost together, before anyone has dug a hole. The first request is easy to explain, and the second one needs a very good reason.",
          "Buying from a production builder in a new subdivision is a different kind of deal. There the deposit is earnest money on a purchase, the builder usually sets the amount, and the big question is when you can get it back. Our guide to [builder deposits on new construction](/guides/builder-deposit-new-construction) covers that.",
        ],
      },
      {
        heading: "States that cap deposits by law",
        paragraphs: [
          "**California** has the strictest rule. For home improvement contracts, a contractor can't take a down payment of more than $1,000 or 10 percent of the contract price, whichever is less, and there's no exception for special-order materials. So on a $50,000 kitchen remodel, the most a contractor can legally take up front is $1,000. After that, no payment can be more than the value of the work already done or materials already delivered. The Contractors State License Board applies the same limit to accessory dwelling units, residential solar, and rebuilding homes in declared disaster areas, including whole new homes. There's a narrow exception for contractors who carry a special blanket performance and payment bond on file with the board.",
          "**Massachusetts** limits the deposit on home improvement contracts to the greater of one-third of the total price or the actual cost of special-order or custom-made materials that have to be ordered in advance. The law covers work on existing, owner-occupied homes with one to four units.",
          "**Maryland** also caps home improvement deposits at one-third of the contract price, and a contractor can't take any payment at all before the contract is signed. Lawmakers there have proposed raising the cap to one-half more than once, so check the Maryland Home Improvement Commission's current rule before you rely on the number.",
          "**Maine** is the one to know if you're building new. Its [home construction contract law](https://legislature.maine.gov/statutes/10/title10sec1487.html) limits the initial down payment to one-third of the contract price, and it covers contracts to build a home as well as to remodel or repair one, once the work is worth more than $3,000. You and the contractor can agree to opt out, but only after the contractor has told you about your rights, so read anything that asks you to waive them.",
          "**Pennsylvania** caps the deposit at one-third of the price on home improvement contracts over $5,000, plus the cost of special-order materials that are listed separately in the contract. **Nevada** limits the down payment on residential improvement work to $1,000 or 10 percent of the price, whichever is less, with an exception for contractors who file a special consumer protection bond. Nevada's rule is written for work on a completed single-family home that the owner lives in.",
          "Notice what most of these laws cover: work on an existing house. A new custom home on an empty lot often falls outside them, with Maine and California's disaster-rebuild rule as exceptions. If you're building new, your contract is usually your main protection, which makes reading the deposit clause even more important.",
          "We checked these limits in December 2026. Other states may have rules we haven't listed, and these laws change, so confirm the current one with your state's contractor licensing board or a construction attorney before you rely on it.",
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
    slug: "construction-loan-draw-inspection",
    title: "What does a construction loan draw inspector actually check?",
    description:
      "How the bank's draw inspection works on a construction loan, what the inspector is and isn't looking at, why a released draw doesn't mean the work is right, and how to use the draw process to protect yourself.",
    updated: U,
    cta: { href: "/tools/payment-schedule", label: "Check your draw schedule free" },
    sections: [
      {
        heading: "Why the bank sends an inspector",
        paragraphs: [
          "When you build with a construction loan, the bank doesn't hand the builder the whole loan at once. It pays out in stages, called draws, as the house goes up. Each time the builder asks for the next draw, the lender wants proof that the work it's paying for actually exists, so it sends an inspector to the site before releasing the money.",
          "That inspector is usually a third party the lender hires, not someone who works for you or the builder. They're commonly paid a set fee per visit by the lender, and many lenders pass that fee on to the borrower, so check your loan documents for a per-draw inspection charge. Ask your loan officer early how many draws your loan allows and what each inspection costs, because both affect how the builder's payment schedule should be set up.",
        ],
      },
      {
        heading: "What the inspector checks",
        paragraphs: [
          "The draw inspection answers one question for the bank: does the progress on site justify the money being requested? The builder's draw request usually lists the stages or line items of the budget with a percentage complete for each. The inspector walks the site, compares what they see with those percentages, and reports back. If the request says framing is 100% complete and the roof trusses aren't up yet, the inspector will mark it down and the lender will release less.",
          "Inspectors typically take photos and note which items are complete, partly complete or not started: foundation, framing, roofing, windows, the rough-ins, insulation, drywall, finishes and so on. Some lenders now accept dated, location-tagged photos for smaller interim checks, but most still want a site visit for major draws.",
          "Lenders also watch the budget as a whole. Most construction loans have to stay “in balance,” which means the money left in the loan has to be enough to finish the house. If costs run over, the lender will usually expect you to put in your own money to cover the difference before it releases the next draw. Many lenders also want lien waivers or a title update before they pay, to make sure no one has filed a lien on the property.",
        ],
      },
      {
        heading: "What the inspector doesn't check",
        paragraphs: [
          "This is the part most owners don't realize. A draw inspector is checking progress, not quality. They're confirming that a stage exists and is roughly as complete as claimed, so the bank isn't paying for work that hasn't happened. They're generally not checking whether the work meets code, matches your plans in detail, uses the products in your contract, or is done well. That's the city inspector's job for code, and yours, or a private inspector's, for everything else.",
          "Draw inspectors also aren't required to hold a home inspector license in most states, and the visit is often short. A wall with the wrong header, a missing hold-down or a crushed duct can sail through a draw inspection, because nobody asked the inspector to look for it.",
          "So a released draw tells you the bank is satisfied the work is there. It doesn't tell you the work is right. Treat it as one check among several, not the final word.",
        ],
      },
      {
        heading: "How to use the draw process to protect yourself",
        paragraphs: [
          "Ask your lender to send you a copy of each draw inspection report. They're short and often include photos, and they give you an independent record of the house's progress on a given date. Compare them with your own photos and with what the builder tells you.",
          "Look at each draw request before it goes to the bank. In most construction loans, the borrower has to approve or sign the draw. That's your moment to raise anything you've seen on site, because once the money is released, your leverage goes with it. If something is wrong or unfinished, say so in writing and ask the lender to hold that line item.",
          "Line up your own checks with the draws. A private inspection before drywall, timed just before the draw that pays for the rough-ins and insulation, is far more useful than one a month later. Our [pre-drywall checklist](/guides/pre-drywall-walkthrough-checklist) shows what to look for, and the [draw schedule guide](/guides/construction-draw-schedule) explains when holding a payment is reasonable.",
          "Finally, keep your own record of every draw: the amount, the stage it paid for, the date, and the lien waivers that came with it. The [payments tracker](/payments) keeps this alongside your stages and flags any payment that's running ahead of the work.",
        ],
      },
    ],
  },
  {
    slug: "can-a-builder-raise-the-price-after-signing",
    title: "Can a builder raise the price after you sign the contract?",
    description:
      "When a builder can legitimately charge more than the contract price, from change orders and allowances to escalation clauses and cost-plus contracts, what to look for before you sign, and what to do if the price goes up anyway.",
    updated: U,
    cta: { href: "/contract", label: "Check your contract's price terms" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Only if the contract allows it, or you agree to it. A signed contract is a promise on both sides, and a builder can't simply decide halfway through that your house costs more. But most construction contracts contain several legitimate ways for the price to change, and many owners don't notice them until the bill arrives. Knowing where they are is the best protection you have.",
          "If you're reading this because a builder has already asked for more money, don't pay or sign anything until you've found the clause they're relying on. If they can't point to one, you're in a much stronger position than they may be suggesting. For anything significant, it's worth having a construction attorney in your state read the contract.",
        ],
      },
      {
        heading: "The legitimate ways a price goes up",
        paragraphs: [
          "**Change orders.** If you ask for something different from the plans, such as a bigger window, a different floor or an extra outlet, the builder is entitled to charge for it. The protection is that every change should be priced in writing and signed by you before the work happens. Our [change order guide](/guides/how-to-handle-change-orders) explains how to keep them under control.",
          "**Allowance overages.** Allowances are placeholder budgets for things you choose later, like cabinets or lighting. If what you choose costs more than the allowance, you pay the difference, often with the builder's markup on top. Low allowances are one of the most common reasons the final price ends up well above the contract price. The [allowance checker](/tools/allowances) compares typical prices so you can spot thin ones.",
          "**Hidden conditions.** If the builder runs into something nobody could have seen when the price was set, such as rock in the excavation, bad soil or rot inside an old wall, most contracts allow an adjustment. A good clause makes the builder stop, show you, and price the fix in writing before going ahead.",
          "**Cost-plus contracts.** If your contract is cost-plus, you pay the actual cost of the work plus the builder's fee, so the price was never fixed in the first place. Our [contract types post](/blog/fixed-price-vs-cost-plus-contract) compares the two.",
        ],
      },
      {
        heading: "Escalation clauses: the one people miss",
        paragraphs: [
          "An escalation clause lets the builder raise the price if certain materials or labor cost more than they did when the contract was signed. They became far more common when lumber prices spiked in the early 2020s; an NAHB survey found that 47% of builders had added one to deal with rising lumber costs. Many contracts that call themselves fixed-price contain one, which means the price isn't really fixed.",
          "Escalation clauses aren't unreasonable in themselves, because a build can take a year and prices do move. What matters is how the clause is written. A fair one names the specific materials it covers, sets a threshold before it kicks in, often a few percent above the price in the bid, and caps the total increase. It requires the builder to show you the invoices. And the best ones work both ways, passing price decreases back to you too.",
          "A vague clause that lets the builder pass on “any increase in costs” with no limit or proof turns your fixed-price contract into something close to cost-plus. If you see one before you sign, ask for a cap, a threshold, a list of covered materials and a requirement for invoices. If the builder won't agree to any of those, it tells you how they expect the risk to fall.",
        ],
      },
      {
        heading: "What to do if the price goes up anyway",
        paragraphs: [
          "Ask the builder, in writing, which part of the contract allows the increase and for the documents behind it: the invoices, the change order, the original bid line. Keep the tone calm. Sometimes the increase is legitimate and you just hadn't spotted the clause; sometimes the builder is testing whether you'll pay.",
          "If there's no clause behind it, you're generally not obliged to pay more than the contract price for the work it describes. That said, a builder losing money on a job is a real risk to you, because a builder under financial strain may cut corners or slow down. Some owners choose to negotiate a partial, documented adjustment in exchange for a firm completion date. If you do, put it in a signed amendment, not a text message.",
          "Don't stop making properly earned payments while you sort it out, unless your contract or your attorney says you can, because that can give the builder grounds to claim you're the one in breach. And keep paying only against finished, inspected work, with lien waivers. If the relationship breaks down completely, our guide to [firing a contractor mid-project](/guides/how-to-fire-a-contractor-mid-project) explains how to do it without making things worse.",
          "Before you sign your next contract, the [contract review](/contract) highlights the price, allowance, change order and escalation terms in plain English, with questions to ask the builder and your attorney.",
        ],
      },
    ],
  },
  {
    slug: "how-to-fire-a-contractor-mid-project",
    title: "How to fire a contractor in the middle of a project",
    description:
      "When it's reasonable to end a construction contract, how to do it in writing without putting yourself in breach, what to do about payments, liens, permits and the site, and the state recovery funds that may help if you lose money.",
    updated: U,
    cta: { href: "/contract", label: "Check your contract's termination clause" },
    sections: [
      {
        heading: "First, make sure it's time",
        paragraphs: [
          "Firing a contractor halfway through a job is expensive and disruptive, even when it's the right call. You'll have to find someone new, who will often charge more to take on another builder's half-finished work, and everything will slow down. So before you act, be honest about what's happening.",
          "Delays, poor communication and small mistakes are frustrating, but they're usually problems to raise firmly in writing, not reasons to end the contract. The situations that typically justify termination are more serious: the contractor has stopped showing up for weeks, work is being done badly and isn't being fixed after you've asked, they've asked for money far ahead of the work, they've lost their license or insurance, subcontractors are calling you because they haven't been paid, or they've failed inspections repeatedly without correcting them.",
          "If you're not sure, it's worth an hour with a construction attorney in your state before you do anything. The way you end a contract matters as much as the reason.",
        ],
      },
      {
        heading: "Read the termination clause",
        paragraphs: [
          "Most construction contracts say how either side can end the agreement. There are usually two kinds of termination. **Termination for cause** is when the contractor has failed to do what the contract requires. **Termination for convenience** lets you end it for any reason, usually in exchange for paying for work done and sometimes a fee. Many residential contracts only allow termination for cause, and they nearly always require written notice and a chance to fix the problem first.",
          "Follow the clause exactly. If it says you must give 7 days' written notice to cure, by certified mail, then do that. Owners who simply change the locks or tell the crew to leave can end up being the ones found in breach, which can make them liable for the contractor's lost profit.",
        ],
      },
      {
        heading: "Give written notice and a chance to fix it",
        paragraphs: [
          "Before terminating for cause, send a written notice to cure. List each problem specifically, with dates and photos, refer to the part of the contract each one breaks, and give the deadline the contract requires to fix them. Keep the tone factual; this letter may be read by a judge one day.",
          "Sometimes the notice alone fixes things, because a contractor who sees a formal letter realizes the job is at risk. If the deadline passes without the problems being fixed, send a second written notice terminating the contract under the clause, again following its requirements for delivery.",
        ],
      },
      {
        heading: "Document everything before they leave",
        paragraphs: [
          "Before and on the day the contractor leaves, photograph and video the whole site, room by room, inside and out. Record exactly what's been finished, what's half done and what materials are on site. Keep copies of the contract, every change order, every invoice and payment, your messages, and inspection reports. Your [photo diary](/diary) and [payments](/payments) records are exactly what you'll need here.",
          "Get an independent opinion of the work if you can. A private inspector or another contractor can tell you what's been done properly, what needs fixing and roughly what it will cost to finish. That report becomes the basis for any final accounting with the old contractor and the scope for the new one.",
        ],
      },
      {
        heading: "Payments, liens, permits and the site",
        paragraphs: [
          "Work out what you owe for work genuinely completed, less the cost of fixing defects, and compare it with what you've paid. Don't make any further payment without lien waivers, and find out which subcontractors and suppliers haven't been paid, because they may still be able to file liens on your house. Our [lien waiver guide](/guides/lien-waivers-explained) explains the risk.",
          "Once the contract has been properly terminated, secure the site: change lock codes, collect keys and garage openers, and make sure the site is safe and weather-protected. Talk to your building department about the permit. In many places the permit is tied to the contractor who pulled it, and the new contractor will need to take it over or pull a new one. Ask your insurer too, since a site left half-built can affect your builder's risk or homeowner's coverage.",
        ],
      },
      {
        heading: "If you've lost money",
        paragraphs: [
          "Start with the contractor's license bond, if they have one, and file a complaint with your state's contractor licensing board. Several states also run recovery funds that can reimburse homeowners who lost money to a licensed contractor, usually after you've won a court judgment and tried to collect. Virginia's Contractor Transaction Recovery Fund caps a single claim at $30,000. Maryland's Guaranty Fund pays up to $30,000 per claimant or the amount you paid the contractor, whichever is less. Washington's Homeowner Recovery Fund offers up to $25,000, depending on available money. Connecticut's Home Improvement Guaranty Fund pays up to $25,000 but doesn't cover new homes, which have a separate New Home Construction Guaranty Fund. Minnesota, Arizona and Hawaii run funds too.",
          "Each fund has its own rules and deadlines, and most only cover contractors who were properly licensed or registered. That's one more reason to check a contractor's license before you hire them, rather than after.",
        ],
      },
    ],
  },
  {
    slug: "building-a-house-outside-city-limits-texas",
    title: "Building a house outside city limits in Texas: who actually checks the work?",
    description:
      "Texas counties mostly can't issue building permits or send inspectors, but state law still requires new homes in unincorporated areas to meet the residential code and pass three inspections. Here's how it really works, what permits still apply, and how to protect yourself.",
    updated: "2026-12-14",
    cta: { href: "/guides/do-i-need-a-private-inspector", label: "Read: when a private inspector is worth it" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "If you're building in the unincorporated part of a Texas county, outside any city's limits, there's usually no building permit, no plan review and no government inspector who will ever visit your site. That surprises a lot of people moving to the Hill Country, the edges of Austin or San Antonio, or the rural land around DFW and Houston. It isn't that the county is careless. In most cases it simply doesn't have the legal power to run a building department.",
          "That doesn't mean there are no rules. Since 2009, state law has required new houses in unincorporated areas to be built to the International Residential Code and to be inspected three times. The catch is who does the inspecting: the builder hires the inspector, and in many counties nobody from the government checks the reports. If you want an inspector who works for you, you have to hire one yourself.",
        ],
      },
      {
        heading: "Why counties don't issue building permits",
        paragraphs: [
          "Texas cities have broad powers to adopt building codes, require permits and inspect construction. Counties don't. Their authority comes only from what the Legislature specifically grants, and for houses that grant is narrow. Burleson County puts it plainly on its permits page: unlike cities, the county has no authority to create or enforce building codes in unincorporated areas, or to require building inspections. Travis County has long said the same, that there is no adopted building code or building inspector for residential development in its unincorporated areas, and Tarrant County states that it does not issue building permits or certificates of occupancy for homes.",
          "Before 2009, a state agency, the Texas Residential Construction Commission, covered some of that ground. When the Legislature abolished it, it added a short section to the Local Government Code, Chapter 233 Subchapter F, which is the rule that applies to most rural home building today.",
        ],
      },
      {
        heading: "What state law requires of your builder",
        paragraphs: [
          "Under Subchapter F, a new single-family house or duplex in an unincorporated area has to conform to the International Residential Code. The statute sets a baseline edition, and counties can point to the edition used in the county seat or, in some cases, adopt a newer one, so ask your county which edition applies. Tarrant County's current guidance, for example, names the 2008-era code or the version the City of Fort Worth uses.",
          "The heart of the law is the inspection requirement. For a new house on a vacant lot, the builder must have at least three inspections done: at the foundation stage, before the concrete is placed; at the framing and mechanical stage, before drywall or other wall covering goes on; and when the house is complete. Those happen to be the same three moments a good phase inspector would pick, which is no coincidence.",
          "The builder chooses the inspector from a list in the statute: a licensed engineer, a registered architect, a professional inspector licensed by the Texas Real Estate Commission, a licensed municipal plumbing inspector, a building inspector employed by a city or other political subdivision, or someone certified by the International Code Council as a residential combination inspector. The builder can use one inspector for all three visits or different ones.",
          "Counties can also require paperwork. Many ask the builder to file a notice before construction starts, giving the location, the start date and the code edition being used, and a second notice within ten days of the final inspection saying whether the house passed. That second notice also has to go to the person the house is being built for. In Tarrant County, failing to get the inspections is a Class C misdemeanor, though the reporting rules there don't apply to an owner building a home to live in themselves.",
        ],
      },
      {
        heading: "The gap this leaves",
        paragraphs: [
          "Read that list again and you'll see the problem. The inspections are real, but the builder selects and pays the inspector, the county usually doesn't visit, and in many places nobody reviews the reports at all. A conscientious builder will use a good independent inspector. A builder cutting corners can choose someone who won't look too hard, and you may not see a single report unless you ask.",
          "So the protection is in your hands. Before you sign, write into the contract that you'll receive a copy of each of the three inspection reports, who the inspector will be, and that you or your own inspector can attend. Ask for a copy of any notice the builder files with the county. Then tie your payments to those reports: the foundation draw is released after a passed foundation inspection, the framing draw after the framing and mechanical inspection, and the final payment after the final. Our guide to [construction draw schedules](/guides/construction-draw-schedule) explains how to set that up.",
          "Many owners also hire their own phase inspector, separate from the builder's. It typically costs a small fraction of the house, and it means someone at the pre-pour, pre-drywall and final stages is working only for you. Our guide on [whether you need a private inspector](/guides/do-i-need-a-private-inspector) covers how to choose one.",
        ],
      },
      {
        heading: "Permits that still apply outside city limits",
        paragraphs: [
          "No building permit doesn't mean no permits at all. The most common one is for septic. If the lot isn't on a city sewer, the on-site sewage system needs a permit, and counties take this seriously because a failing septic system affects neighbours and water wells. Expect a site evaluation and a designed system before you can build.",
          "If any part of the lot is in a FEMA flood zone, you'll need a floodplain permit before work begins, and possibly a flood study and an elevation certificate. Harris County, for instance, requires foundation drawings stamped by a Texas engineer for homes in its regulated floodplain. A new driveway onto a state highway needs a TxDOT permit, and one onto a county road usually needs county approval. Clearing an acre or more of land brings in the state's construction stormwater rules.",
          "Two more things catch people out. First, land just outside a city may sit in its extraterritorial jurisdiction, where some city rules can still reach, so check before assuming you're entirely outside. Second, deed restrictions and HOA rules apply regardless, and the county won't enforce them for you or against you, which means it's on you to read them.",
        ],
      },
      {
        heading: "On the coast: the windstorm certificate",
        paragraphs: [
          "If you're building in one of the 14 coastal counties, from Cameron up to Jefferson, or in the part of Harris County east of Highway 146, there's one inspection that applies whether you're inside a city or not. To qualify for wind and hail coverage from the Texas Windstorm Insurance Association, new construction needs a certificate of compliance from the Texas Department of Insurance, known as a WPI-8.",
          "The application has to go in before construction starts, and the inspections are done by a TDI-appointed engineer or windstorm inspector while the work is underway. Skipping it can leave you unable to insure the house against the very storms the coast is known for. Make the WPI-8 a written requirement in your contract, and keep the certificate with your other important papers. Our [hurricane zone guide](/guides/building-in-a-hurricane-zone) explains the building details those inspections look at.",
        ],
      },
      {
        heading: "A simple plan if you're building outside city limits",
        paragraphs: [
          "Start by calling the county, usually the engineering, development services or environmental health office, and ask three questions: do you require a notice of residential construction, which code edition applies, and what permits will I need for septic, floodplain and the driveway. Write down the answers and the name of the person you spoke to.",
          "Then put the inspections in your contract, ask for every report, and hire your own inspector if you can. Keep everything, including reports, notices, septic approval and any windstorm certificate, in one place. When you sell the house, a buyer's lender and inspector will ask for exactly these documents, and a rural house with a full paper trail is a far easier sale. The [Texas page](/build-in/texas) has more on building in the state, and the [foundation checklist](/guides/foundation-inspection-checklist) shows what to look at before your first pour.",
        ],
      },
    ],
  },
  {
    slug: "post-tension-slab-inspection-texas",
    title: "Post-tension slab foundations in Texas: what to check before and after the pour",
    description:
      "Most new Texas homes sit on a post-tension slab because of expansive clay. A homeowner's guide to how these foundations work, what to look at before the concrete arrives, what happens at stressing, and the one thing you must never do to a PT slab.",
    updated: "2026-12-14",
    cta: { href: "/stage/site-preparation-foundation", label: "Open the free foundation checklist" },
    sections: [
      {
        heading: "Why so many Texas houses use post-tension slabs",
        paragraphs: [
          "Much of Texas is built on clay that moves. Across the Blackland Prairie, the Gulf Coast plain and large parts of Central Texas, the soil is rich in clays that swell when they get wet and shrink when they dry out. Geotechnical engineers measure this with a number called the plasticity index; clays below about 20 are only mildly expansive, and many Texas soils test well above that. Over a few wet springs and drought summers, that movement can crack an ordinary slab and the house on top of it.",
          "A post-tension slab is the usual answer. Instead of relying mainly on rebar, the slab has a grid of high-strength steel cables, called tendons, running through it. A few days after the pour, a crew pulls each tendon tight with a hydraulic jack and locks it off. The tension squeezes the concrete together, which makes the slab far better at resisting the bending and cracking that shifting clay causes. The residential code requires post-tension slabs on expansive soils to be designed to the Post-Tensioning Institute's standards, so every one should come with an engineer's design.",
        ],
      },
      {
        heading: "Start with the paperwork",
        paragraphs: [
          "Before anyone pours concrete, two documents should exist. The first is a soils report from a geotechnical engineer, based on borings taken on your actual lot. It tells the slab designer how much the clay is likely to move. The second is the foundation plan, sealed by a licensed engineer, showing the slab thickness, the size and layout of the grade beams, the tendon layout and the extra reinforcing at corners and openings.",
          "Ask your builder for both, and keep copies. If the builder uses a standard plan from another subdivision, ask whether the engineer checked it against your soils report. A slab designed for mild soil can struggle on a lot with highly expansive clay. Our [foundation inspection checklist](/guides/foundation-inspection-checklist) covers the general checks that apply to any slab.",
        ],
      },
      {
        heading: "Before the pour: what to look at",
        paragraphs: [
          "The pre-pour stage is your one chance to see the tendons, so it's worth an hour on site, ideally alongside your own inspector. Start with the beams. The trenches for the grade beams should match the depth and width on the plan, be clean and firm at the bottom, and have no standing water or loose soil. Measure a few with a tape.",
          "Look at the plastic vapor retarder spread across the pad. It should cover the whole area under the slab, with seams lapped and taped and no large tears. It's what keeps ground moisture from coming up into your floors.",
          "Then look at the tendons themselves. On houses they commonly run about three to four feet apart in each direction, but your plan sets the actual spacing, so compare a few against it. They should sit up on plastic chairs or supports, spaced roughly every four feet, so they end up near the middle of the slab's thickness rather than lying on the plastic. A tendon resting on the ground ends up in the wrong place in the concrete and does less of its job.",
          "At the slab edges, check the anchors. The fixed end, called the dead end, is nailed to the form board. The other end, the stressing or live end, has a plastic pocket former that leaves a recess in the slab edge so the crew can get a jack onto the tendon later, and it needs to be fixed firmly to the form so it doesn't move during the pour. Look along the tendons for torn plastic sheathing, especially near the anchors; small tears should be repaired with tape before concrete arrives, because that sheathing and its grease protect the steel from corrosion for the life of the house.",
          "Finally, look where the plumbing comes up through the slab. Tendons should be routed smoothly around pipes, not kinked or forced against them, and the extra bars the engineer calls for at corners and around openings should be there. Make sure the under-slab plumbing has been tested, the termite treatment is done if your area needs it, and the required foundation inspection has passed before the concrete truck is booked. Take photos from every side. They're your map of where the tendons run.",
        ],
      },
      {
        heading: "Pour day and stressing",
        paragraphs: [
          "On pour day, two things matter most. The concrete should be placed in one continuous operation without cold joints, and it shouldn't be watered down at the site to make it easier to spread, which weakens it. The crew should vibrate the concrete well around the anchors, particularly at the corners where several tendons end close together, because voids there can cause a tendon anchor to break out when it's stressed.",
          "A few days later, usually within the 3 to 10 day window the Post-Tensioning Institute recommends and once the concrete has reached the strength the engineer specifies, the stressing crew returns. They pull each tendon to its design force and measure how much it stretches, called its elongation. Those measurements are written down for every tendon and compared with the engineer's expected values. Because house tendons are relatively short, the Institute allows a somewhat wider tolerance on residential slabs than on big commercial ones.",
          "Ask for a copy of the stressing record. It's the only proof the tendons were actually tensioned, and a slab whose tendons were never stressed looks exactly like one that was. The tendon tails sticking out of the slab edge shouldn't be cut off until the engineer has reviewed and accepted the record. After that, the tails are cut, the anchors are capped and the pockets are filled with grout so no steel is left exposed. Before the siding or brick goes on, walk the perimeter and check that every pocket has been filled.",
        ],
      },
      {
        heading: "Living on a post-tension slab",
        paragraphs: [
          "There's one rule every owner of a PT slab needs to know: never drill or cut into the slab without first finding out where the tendons are. Each one is under tens of thousands of pounds of force, and cutting one is dangerous, expensive to repair, and weakens the foundation. Many builders stamp a warning in the garage slab for this reason. If you ever need to anchor something into the floor, add a plumbing line or install a floor outlet, hire a concrete scanning service first. Your pre-pour photos help too.",
          "The other habit is keeping the moisture around the foundation steady. Expansive clay moves most when it swings between soaked and parched. Good drainage away from the house, gutters that discharge well clear of the slab, and sensible watering of the soil near the foundation during long droughts all help. Plant trees well away from the house, since their roots dry out the clay.",
          "If you're building outside a city, read our guide to [building outside city limits in Texas](/guides/building-a-house-outside-city-limits-texas), because the foundation inspection may be one your builder arranges rather than the county. And keep the soils report, the foundation plan, the inspection report and the stressing record together. They're the documents a future buyer's inspector, an insurer or a foundation engineer will ask for first.",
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

const MONEY = new Set(["construction-loan-draw-inspection", "can-a-builder-raise-the-price-after-signing", "how-to-fire-a-contractor-mid-project", "how-much-deposit-should-a-builder-ask-for", "how-to-compare-builder-bids", "construction-draw-schedule", "how-to-handle-change-orders", "cost-to-build-a-house-per-square-foot"]);

/** About 230 words a minute across every paragraph and list item. */
function readMinutes(guide) {
  const words = guide.sections
    .flatMap((section) => [...(section.paragraphs || []), ...(section.after || []), ...(section.list || [])])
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
  .map((guide) => ({ ...guide, ...(guideExtras[guide.slug] || {}), readMinutes: readMinutes(guide) }));

export { TOPICS };

export function getGuide(slug) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}
