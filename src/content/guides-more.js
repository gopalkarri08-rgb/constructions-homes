/**
 * More free guides, one search question each. Numbers come from the same sources as the
 * checklists: the 2021 IRC and IECC, NAHB and Census cost and time data, FEMA, USGS and EPA.
 * Paragraphs may contain [links](/path) and **bold**. Read time is computed in guides.js.
 */

import { FROST_BY_ZONE } from "../data/frost.js";

const U = "2026-12-12";

export const moreGuides = [
  {
    slug: "how-deep-should-footings-be",
    title: "How deep should house footings be?",
    description:
      "Footing depth and size for a new house explained: the 12-inch code minimum, how the frost line changes it in colder states, the widths for one to three stories, and what to measure before the pour.",
    updated: "2026-12-27",
    published: U,
    cta: { href: "/stage/site-preparation-foundation", label: "See the foundation checklist" },
    sections: [
      {
        heading: "Why the frost line decides the depth",
        paragraphs: [
          "Under the 2021 International Residential Code, the bottom of a footing has to be at least 12 inches below undisturbed ground (section R403.1.4). Wherever the ground freezes in winter, it also has to go below the frost line, which in the northern states can mean four or five feet. Your local building department publishes the required frost depth for your area, and that number is the one that counts.",
          "The reason is simple physics. When wet soil freezes it expands, and it can lift anything sitting in it. A footing that sits above the frost line gets pushed up a little each winter and settles back each spring, and over the years that movement shows up as cracked foundations, sticking doors and sloping floors. Getting the footing below the frost line means the house sits on ground that never freezes.",
        ],
      },
      {
        heading: "Typical footing depth by climate zone",
        paragraphs: [
          "Frost depth follows climate, so the energy code's climate zones are a good rough guide. If you don't know your zone, your [state's page](/build-in) shows it.",
        ],
        table: {
          caption: "Typical depth to the bottom of the footing. Your building department sets the exact figure.",
          head: ["Climate zone", "Where that is", "Typical depth"],
          rows: [
            ["1 and 2", "South Florida, the Gulf Coast, southern Arizona", FROST_BY_ZONE[2].range],
            ["3", "Much of the South, and coastal California", FROST_BY_ZONE[3].range],
            ["4", "The middle of the country, roughly Virginia to Kansas", FROST_BY_ZONE[4].range],
            ["5", "Much of the lower Midwest and southern New England", FROST_BY_ZONE[5].range],
            ["6", "Much of the upper Midwest and northern New England", FROST_BY_ZONE[6].range],
            ["7", "Northern Minnesota, northern North Dakota, southern Alaska", FROST_BY_ZONE[7].range],
            ["8", "Northern Alaska", FROST_BY_ZONE[8].range],
          ],
        },
        after: [
          "Zones are drawn county by county, so the places in the table are only examples. In zones 1 and 2 frost is rare, and the 12-inch code minimum is what usually applies.",
          "Some states write the number straight into their rules. [Minnesota's](https://www.revisor.mn.gov/rules/1303.1600/) sets a minimum of 5 feet in the north of the state and 3 and a half feet in the south, unless a soils engineer determines otherwise.",
        ],
      },
      {
        heading: "When a footing can be shallower than the frost line",
        paragraphs: [
          "Going below the frost line is the usual answer, but the code allows others (R403.1.4.1). A footing can sit on solid rock. It can also be part of a frost-protected shallow foundation, where rigid insulation around the edge of a heated house keeps the ground underneath from freezing, so the footing doesn't have to go as deep.",
          "If your trench looks shallower than the local frost depth, ask which of these methods the plans use and where it's drawn. A frost-protected design depends on its insulation, so check that it's the right thickness and in the right place before it's buried. If nobody can point to it on the plans, stop and ask the engineer or the building department before the pour.",
        ],
      },
      {
        heading: "How wide and how thick",
        paragraphs: [
          "Depth is only half of it. A footing spreads the weight of the house over enough soil to carry it, so its width depends on how heavy the house is and how strong the soil is. For a typical one-story house, the code's minimum is a footing at least 12 inches wide and 6 inches thick (R403.1.1). A two-story house on soft soil, rated at 1,500 pounds per square foot, needs about 15 inches of width, and a three-story house can need up to about 23 inches.",
          "The footing should also project at least 2 inches past the face of the foundation wall on each side. For the concrete itself, footings need at least 2,500 psi (Table R402.2). Concrete that is exposed to the weather, like foundation walls above ground, porches and steps, needs 3,000 to 3,500 psi in places where weathering is moderate or severe. If your soils report or engineer calls for something larger or stronger, their number wins.",
        ],
      },
      {
        heading: "What to check before the concrete arrives",
        paragraphs: [
          "Footings are one of the few things on a house you can check with nothing more than a tape measure, and they are completely buried within days. Before the pour, measure from where the finished ground will be down to the bottom of the trench, in a few places around the house. Compare it with the depth your building department requires.",
          "Then look at the bottom of the trench. It should be firm, undisturbed soil, not loose fill that was dug out and thrown back. There shouldn't be standing water, mud or, in winter, frozen ground. If any of those are present, ask before the concrete truck arrives, not after. Our [foundation inspection checklist](/guides/foundation-inspection-checklist) covers the rest of what to look at.",
        ],
      },
    ],
  },
  {
    slug: "slab-vs-crawlspace-vs-basement",
    title: "Slab, crawlspace or basement: which foundation should you build?",
    description:
      "How the three common house foundations compare on cost, moisture, access for future repairs and climate, and the specific things to check on site for each one before it gets covered.",
    updated: U,
    cta: { href: "/stage/site-preparation-foundation", label: "See the checks for your foundation" },
    sections: [
      {
        heading: "How to think about the choice",
        paragraphs: [
          "The foundation decision is usually made early, often by the builder, and then lived with for the life of the house. Climate and the lot do most of the choosing. In warm places with flat lots, slabs are the norm. In cold climates, where footings have to go deep anyway, a basement often costs only a little more than the foundation walls you would need regardless. Crawlspaces sit in between and are common in the Southeast, the Pacific Northwest and on sloping lots.",
          "Within those limits, the real trade-off is cost against access. Each option makes future repairs easier or harder, and each has one or two details that decide whether it stays dry. Those details are what's worth checking on site.",
        ],
      },
      {
        heading: "Slab-on-grade",
        paragraphs: [
          "A slab is the cheapest and fastest foundation to build. The house sits on a concrete floor poured directly on prepared ground, and the plumbing drains and often the water lines run underneath it. That's also its main downside: if a pipe under the slab leaks years later, fixing it means breaking through the floor.",
          "Before the pour, look for the plastic vapor retarder under the slab. Code requires at least 6-mil plastic, though 10 to 15-mil is much more durable, and the seams should overlap by about 6 inches. It's what keeps ground moisture from wicking up into your floors. Ask to see the under-slab drain lines tested before the concrete goes on, usually by filling them to a 10-foot column of water and holding it for 15 minutes. In climate zone 3 and colder, look for foam insulation at the edge of the slab, where most of a slab's heat is lost.",
        ],
      },
      {
        heading: "Crawlspace",
        paragraphs: [
          "A crawlspace raises the house on short foundation walls, leaving a space underneath that plumbers and electricians can reach later. It costs more than a slab, but it makes future repairs and changes much easier. Whether a crawlspace works well comes down almost entirely to moisture control.",
          "The soil should be covered completely with a plastic ground cover, with seams overlapped about 6 inches and the edges run up the foundation walls. The crawlspace should then be built one of two ways: vented, with about 1 square foot of vent for every 150 square feet of floor, or sealed and conditioned as part of the house. Each approach works. A mix of the two, with sealed walls and open vents, is what causes damp, musty crawlspaces. Finally, check that there's an access opening of at least 18 by 24 inches so someone can actually get in.",
        ],
      },
      {
        heading: "Basement",
        paragraphs: [
          "A basement is the most expensive option, but it also adds real space, whether for storage, mechanical equipment or finished rooms. It's the natural choice in cold climates, where footings already go 3 to 5 feet deep to get below the frost line.",
          "The risk with a basement is water, so the waterproofing details deserve your attention before anything is backfilled. The outside of the walls should be damp-proofed from the footing up to grade, and there should be a perforated drain in gravel running around the footing to carry water away. That drain needs somewhere to go: a sump pit and pump, or a pipe running out to daylight on a sloping lot. In areas with high radon, you'll also want a gravel layer and a vent pipe under the slab; our [radon guide](/guides/radon-resistant-new-construction) explains why it's far cheaper to build in than to add later.",
        ],
      },
    ],
  },
  {
    slug: "what-r-value-insulation-do-i-need",
    title: "What R-value insulation do I need for a new house?",
    description:
      "Attic, wall, floor, basement and slab insulation R-values by climate zone under the 2021 IECC, why your state's code may ask for less, and how to check the insulation yourself before drywall covers it.",
    updated: U,
    cta: { href: "/stage/insulation-air-sealing", label: "See the insulation checklist" },
    sections: [
      {
        heading: "What R-value means, and why it's worth checking",
        paragraphs: [
          "R-value measures how well insulation resists heat flow. Higher is better. The energy code sets a minimum for each part of the house based on your climate zone, and those minimums are what your builder has to meet. Insulation is one of the cheapest parts of a house and one of the hardest to fix later, so it's worth a few minutes of your attention before the drywall goes up.",
        ],
      },
      {
        heading: "Attics and walls by climate zone",
        paragraphs: [
          "Under the 2021 International Energy Conservation Code, a house in zone 1, the hottest part of the country, needs R-30 in the attic and R-13 in the walls. In zones 2 and 3, the attic requirement jumps to R-49. Walls stay at R-13 in zone 2, while zone 3 asks for R-20 in the wall cavity, or R-13 in the cavity plus R-5 of continuous foam board on the outside.",
          "From zone 4 north, attics need R-60. Walls in zones 4 through 8 need R-30 in the cavity, or R-20 plus R-5 board, or R-13 plus R-10 board. The foam board options exist because continuous insulation on the outside of the studs also covers the wood framing, which otherwise conducts heat straight through the wall.",
        ],
      },
      {
        heading: "Foundations and floors",
        paragraphs: [
          "Slabs lose most of their heat at the edges, so the code asks for R-10 insulation at the slab edge, running 2 feet deep in zone 3 and 4 feet deep in zones 4 and colder. Basement walls need R-5 board or R-13 in a stud cavity in zone 3, R-10 board in zone 4, and R-15 board or R-19 in a cavity in zones 5 through 8.",
          "For floors over a crawlspace or other unheated space, the requirement is R-13 in zones 1 and 2, R-19 in zones 3 and 4, R-30 in zones 5 and 6, and R-38 in zones 7 and 8.",
        ],
      },
      {
        heading: "Your state may ask for less",
        paragraphs: [
          "States adopt energy codes on their own schedules, and some still use the 2009 or 2015 editions, which ask for less insulation than 2021. The energy compliance form on your permit is the legal minimum for your house. Even so, building to the 2021 numbers is a sound target. The extra cost is small during construction, and you'll be heating and cooling the house for decades.",
        ],
      },
      {
        heading: "How to check it yourself",
        paragraphs: [
          "Most batt insulation has its R-value printed right on the facing, so in the walls you can simply read it. In the attic, blown insulation should have depth markers, small rulers stapled to the framing, at roughly one per 300 square feet. Check that the depth matches what the R-value needs.",
          "Then look at the quality of the installation, which matters as much as the number. Batts should fill each cavity completely, cut neatly around wires and electrical boxes rather than stuffed or crushed behind them. Gaps and compressed spots can cut the real performance of a wall well below its label. Photograph every wall before drywall covers it, and see our [blower-door test guide](/guides/blower-door-test-explained) for the air sealing that should happen at the same time.",
        ],
      },
    ],
  },
  {
    slug: "blower-door-test-explained",
    title: "Blower-door test: what it is and what number to pass",
    description:
      "How a blower-door test measures air leakage in a new house, the 3 and 5 ACH50 limits in the energy code, and how to make sure your house passes the first time instead of after drywall.",
    updated: U,
    cta: { href: "/stage/insulation-air-sealing", label: "See the air-sealing checks" },
    sections: [
      {
        heading: "What the test does",
        paragraphs: [
          "A blower-door test is the energy code's way of checking how airtight a house is. A tester sets up a frame with a powerful fan in one of your exterior doors, closes everything else, and runs the fan to pull air out of the house. As the pressure inside drops, outside air rushes in through every gap, crack and hole in the building. The equipment measures how much air the fan has to move to hold the pressure steady, and that tells you how leaky the house is.",
          "The result is given in air changes per hour at 50 pascals, written ACH50. It's the number of times the whole volume of air in the house would be replaced in an hour at that test pressure. Lower means tighter, and tighter means lower energy bills, fewer drafts and better control over humidity.",
        ],
      },
      {
        heading: "The number you need to hit",
        paragraphs: [
          "Under the 2021 International Energy Conservation Code's prescriptive path, new houses in climate zones 1 and 2 must test at 5 ACH50 or less, and houses in zones 3 through 8 at 3 ACH50 or less. Even under the alternative compliance paths, no new house is allowed to exceed 5 ACH50.",
          "Energy codes from the 2012 edition onward require the test for new homes, and most states now enforce it. Your permit's energy form will tell you which edition and which target apply to your house.",
        ],
      },
      {
        heading: "How to pass the first time",
        paragraphs: [
          "The official test usually happens near the end of the build, which is the worst moment to find out a house is leaky, because by then the leaks are behind finished walls. The single best thing you can do is ask for a test before drywall, sometimes called a pre-drywall or rough test. At that stage, the tester can pressurize the house while you or the crew walk around and feel exactly where air is coming in, and every leak is still easy to seal.",
          "The usual culprits are predictable. Holes drilled through the top plates of walls for wires and pipes. The rim joist, where the floor framing sits on the foundation. The attic hatch, which is often just a loose panel. And gaps around windows and doors. Ask your builder how each of these is being sealed, and look for foam or caulk around every penetration during your [pre-drywall walkthrough](/guides/pre-drywall-walkthrough-checklist).",
          "When the final test is done, ask for the report in writing with the number on it. It's part of your permit file, and it's useful evidence of the house's quality if you ever sell.",
        ],
      },
    ],
  },
  {
    slug: "how-long-does-it-take-to-build-a-house",
    title: "How long does it take to build a house?",
    description:
      "Average build times for a new custom home from permit to completion, how many weeks each construction stage usually takes, and the common reasons builds run late.",
    updated: U,
    cta: { href: "/stages", label: "See all eight stages" },
    sections: [
      {
        heading: "The averages",
        paragraphs: [
          "It depends a lot on who is building it. According to the Census Bureau's Survey of Construction for 2024, a house built by a hired contractor on the owner's own lot, which is what most people mean by a custom home, took about 12 months from permit to completion. Houses built for sale by a builder, the kind you buy in a new subdivision, were faster at about 7 to 8 months, because production builders repeat the same plans with the same crews. Owner-built homes, where the owner acts as their own general contractor, took longest at about 15 months.",
          "Those numbers start at the permit. Before that come design, engineering, bidding and the permit itself, which can easily add several months, and in some busy jurisdictions the permit alone takes longer than the foundation.",
        ],
      },
      {
        heading: "How the time splits across the stages",
        paragraphs: [
          "NAHB's 2026 survey of builders gives a useful picture of how the weeks are spent, measured on built-for-sale homes. Site work and the foundation take about 2 weeks each. Framing takes about 3.7 weeks, and the plumbing, electrical and HVAC rough-ins about the same again. Exterior finishes take about 3.4 weeks.",
          "Interior finishes are the longest stage by far, at about 6.4 weeks, because they involve the most trades working one after another: drywall, trim, cabinets, countertops, flooring, paint, fixtures. The final steps, including the last inspections, cleanup and punch list, take about 3.6 weeks. Custom homes usually take longer at each step than these production figures, especially at finishes, where more of the choices are one-off.",
        ],
      },
      {
        heading: "What slows a build down",
        paragraphs: [
          "Most delays come from a handful of predictable causes. Inspections that weren't booked ahead leave the house sitting idle for days while it waits. Change orders after framing ripple through every trade that follows. Weather hits hardest during the foundation and while the house is being dried in, before the roof and windows are on. And selections that aren't made in time hold up orders for things like windows, cabinets and tile, some of which have lead times of many weeks.",
          "The last two are the ones you control. Make your choices early and stick to them where you can. Our [schedule](/schedule) lets you put the stages on a calendar and shows when the build starts slipping, and the [stage guide](/stages) explains what happens in each one.",
        ],
      },
    ],
  },
  {
    slug: "cost-to-build-a-house-per-square-foot",
    title: "How much does it cost to build a house per square foot?",
    description:
      "Median construction cost per square foot for custom homes by US region, how that money splits across the stages of a build, and how to use both numbers to sanity-check a builder's bid.",
    updated: U,
    cta: { href: "/tools/payment-schedule", label: "Check a payment schedule free" },
    sections: [
      {
        heading: "Cost per square foot by region",
        paragraphs: [
          "NAHB's analysis of Census data for custom homes started in 2024 puts the national median construction cost at about $166 per finished square foot, not counting the land. A median means half of homes cost more and half cost less, and the spread is wide.",
          "Region matters a lot. New England is the most expensive at about $190 or more per square foot, followed closely by the Middle Atlantic at about $188 and the East North Central states around the Great Lakes at about $186. The Mountain states come in at about $169 or more, the Pacific at about $167 and the South Atlantic at about $155. The cheapest regions are the West South Central states, including Texas, at about $138 or less, and the East South Central states at about $129 or less.",
          "Treat these as a starting point. Your finishes, the complexity of the design, the lot and the local labor market can easily move your number by a third in either direction.",
        ],
      },
      {
        heading: "Where the money goes",
        paragraphs: [
          "NAHB's 2024 cost survey breaks construction cost down by stage, and it's a useful map. Interior finishes take the biggest share, at 24.1%. Plumbing, electrical and HVAC together come next at 19.2%. Framing is 16.6%, exterior finishes 13.4%, and foundations 10.5%. Site work accounts for 7.6%, the final steps 6.5%, and other costs 2.1%.",
          "One thing jumps out from those numbers. The foundation, framing and mechanical systems, the parts that end up hidden inside the walls and under the floors, add up to nearly half the cost of the house. That's why checking work before it's covered matters so much.",
        ],
      },
      {
        heading: "Using these numbers to check a bid",
        paragraphs: [
          "Start by dividing the bid by the finished square feet and comparing it with the regional median. A bid far below the median for your region usually means something is left out, the allowances are low, or the builder hasn't fully priced your design. It doesn't prove a problem, but it should prompt questions; our guide to [comparing builder bids](/guides/how-to-compare-builder-bids) explains which ones.",
          "Then look at the payment schedule. Compare each draw with the share of cost for the stage it pays for. A draw much larger than its stage's share means you'd be paying ahead of the work, which leaves you with less leverage if anything goes wrong. The free [payment schedule check](/tools/payment-schedule) does this comparison for you.",
        ],
      },
    ],
  },
  {
    slug: "foundation-inspection-checklist",
    title: "Foundation inspection checklist for a new home",
    description:
      "What to check before the footings are poured, before a slab is poured, and before framing and backfill: footing size and depth, rebar, vapor barrier, termite treatment, anchor bolts and drainage.",
    updated: U,
    cta: { href: "/stage/site-preparation-foundation", label: "Open the foundation checklist" },
    sections: [
      {
        heading: "Why the foundation deserves your attention",
        paragraphs: [
          "The foundation is about a tenth of what a house costs, and it's the part you're least able to fix later. Once concrete is poured and soil is backfilled, mistakes are buried for good. The checks below happen at three moments, and each one comes just before something gets covered. None of them needs special tools, and most take fifteen minutes.",
        ],
      },
      {
        heading: "Before the footings are poured",
        paragraphs: [
          "Look at the trench. Its bottom should be at least 12 inches below undisturbed ground and below the frost line for your area, and it should be firm and dry, without mud, standing water or loose soil. Our guide to [footing depth](/guides/how-deep-should-footings-be) explains the numbers.",
          "Measure the forms. Footings for a typical house should be at least 12 inches wide and 6 inches thick, and wider for two or three stories on soft soil. Look at the rebar: it should sit on supports, sometimes called chairs or dobies, rather than lying in the dirt, so that about 3 inches of concrete will surround it on the soil side. Steel lying on the ground ends up at the bottom of the footing, where it does little good and can rust.",
          "Finally, make sure the footing inspection is booked and passed before the concrete truck is scheduled. Pouring before the inspector arrives is one of the few mistakes on a house that's truly hard to undo.",
        ],
      },
      {
        heading: "Before a slab is poured",
        paragraphs: [
          "If your house is on a slab, there's a second check before that pour. Look for about 4 inches of clean gravel or sand as the base, then at least 6-mil plastic over it, with the seams overlapped by 6 inches. That plastic is what stops ground moisture from coming up through your floors.",
          "Make sure the plumbing under the slab has been tested and inspected, because after the pour it's buried in concrete. In areas where termites are common, the soil treatment has to happen now, before the slab goes on; get the certificate (see our [termite guide](/guides/termite-treatment-new-construction)). And check that the slab will be at least 3-1/2 inches thick.",
        ],
      },
      {
        heading: "Before framing and backfill",
        paragraphs: [
          "Once the foundation walls are up, look at the anchor bolts that will tie the house to them. They should be at least 1/2 inch in diameter, embedded at least 7 inches into the concrete, spaced no more than 6 feet apart, and placed within 12 inches of the end of each piece of sill plate. Missing bolts at the corners and at plate ends are a common miss.",
          "Check that the top of the foundation wall sits at least 6 inches above where the finished ground will be, so the wood framing stays out of splash and soil. On a basement, make sure the damp-proofing and the footing drain are complete before any soil goes back against the walls. Once it's backfilled, the only way to check is to dig it out again.",
        ],
      },
    ],
  },
  {
    slug: "electrical-rough-in-checklist",
    title: "Electrical rough-in checklist: what to check before drywall",
    description:
      "What to check at electrical rough-in in a new house before the walls close: outlet spacing, circuits and wire sizes, stapling and nail plates, GFCI and AFCI protection, and smoke and CO alarms.",
    updated: "2026-12-27",
    published: U,
    cta: { href: "/stage/mep-rough-in", label: "Open the rough-in checklist" },
    sections: [
      {
        heading: "Why rough-in is your moment",
        paragraphs: [
          "Electrical rough-in is the stage when the wires have been pulled through the framing and the boxes for outlets, switches and lights are nailed in place, but nothing is covered yet. It's the cheapest moment in the whole build to move an outlet or add one. After drywall, the same change means cutting, patching and painting. Walk the house with your plans and your list of what you asked for, and take a photo of every wall.",
          "The numbers below come from the National Electrical Code. Cities and states adopt different editions and make their own changes, so treat them as a guide to what to ask about. Your electrical inspector has the final word.",
        ],
      },
      {
        heading: "Outlets: the spacing rules",
        paragraphs: [
          "The National Electrical Code's spacing rule for living areas (NEC 210.52) is easy to remember once you know the logic: no point along a wall should be more than 6 feet from an outlet. That's so a lamp with a typical 6-foot cord can be placed anywhere without an extension cord. Any wall at least 2 feet wide needs an outlet.",
          "Kitchen counters are stricter. No point along the counter should be more than 24 inches from an outlet, which in practice means one about every 4 feet. Each bathroom needs an outlet within 36 inches of the sink, and the house needs outdoor outlets at the front and back. Beyond the code minimum, check the outlets you specifically asked for, such as one inside a pantry for a charging station, or one behind where the TV will hang.",
          "Kitchen islands need a closer look, because the rule changed. Under the 2023 code an island outlet is no longer required, but the builder has to leave a way to add one later, and an outlet that serves the island top can't go on the side of the cabinet below it. Some places still use older rules that require one. If you want power at the island, settle where it goes now, because the wiring usually has to come up through the floor.",
        ],
      },
      {
        heading: "Circuits and wire sizes",
        table: {
          caption: "The standard pairings for copper cable in a house",
          head: ["Breaker", "Copper wire", "Where you'll usually see it"],
          rows: [
            ["15 amp", "14 gauge", "Lights and general outlets"],
            ["20 amp", "12 gauge", "Kitchen counters, bathrooms, laundry"],
            ["30 amp", "10 gauge", "Electric dryer, many water heaters"],
          ],
        },
        paragraphs: [
          "Every circuit's wire has to be heavy enough for the breaker that protects it, or the wire can overheat before the breaker trips. Thicker wire than the table shows is fine; thinner isn't. Wire gauge is printed on the cable's sheath, and you'll often see 14-gauge in white sheathing and 12-gauge in yellow, which makes it easy to spot a mismatch at the panel.",
          "Kitchens need at least two 20-amp circuits for the countertop outlets, because toasters, kettles and mixers draw a lot of power. Bathrooms and the laundry need their own 20-amp circuits too. If you're planning an EV charger, a workshop, a hot tub or an electric range, now is the time to confirm the dedicated circuit is there.",
        ],
      },
      {
        heading: "Stapling, nail plates and boxes",
        paragraphs: [
          "Cable should be held in place, not left hanging. [St. Paul, Minnesota's rough-in checklist](https://www.stpaul.gov/sites/default/files/2023-06/DSI.Bldg_Electrical_Checklist%20Dwelling%20Unit%20Rough%20In.pdf) is a good example of what an inspector looks for: cable secured within 12 inches of each box, and at least every 4 and a half feet after that. Single-gang plastic boxes without a clamp are stricter, usually 8 inches.",
          "Then look at every place a cable passes through a stud. If the hole or the cable is closer than 1 and a quarter inches to the edge of the wood, it needs a steel nail plate, because that's how deep a drywall screw or a picture nail can reach. Missing plates are easy to spot and cheap to fix today. After drywall, the first sign may be a dead circuit.",
        ],
      },
      {
        heading: "GFCI, AFCI and alarms",
        paragraphs: [
          "Ground-fault protection, the GFCI outlets with test and reset buttons or GFCI breakers in the panel, is required where water and electricity are likely to meet: kitchen counters, bathrooms, the garage, outdoors, basements and the laundry. It cuts power in a fraction of a second if current leaks to ground, which is what protects someone with wet hands. The 2023 code extends it to every outlet in the kitchen, not only the ones at the counter.",
          "Arc-fault protection, or AFCI, does a different job. It watches for the kind of sparking that a damaged or loose wire makes, and it's there to prevent fires. Recent codes require it on the 15 and 20-amp circuits serving most living spaces, including bedrooms, living rooms, kitchens and laundry areas. It's usually built into the breaker, so ask the electrician to show you which breakers will have it.",
          "Smoke alarms are wired at rough-in too. They're needed in each bedroom, outside each sleeping area and on every level of the house, and they must be interconnected so that one going off sets them all off. If the house has gas appliances, a fireplace or an attached garage, carbon monoxide alarms are needed outside the bedrooms as well. Our [pre-drywall checklist](/guides/pre-drywall-walkthrough-checklist) covers everything else to look at while the walls are open.",
        ],
      },
    ],
  },
  {
    slug: "plumbing-rough-in-checklist",
    title: "Plumbing rough-in checklist for a new house",
    description:
      "Drain slope, venting, fixture spacing, the pressure tests that should happen before the walls close, and the finish details to check in a new home's plumbing.",
    updated: U,
    cta: { href: "/stage/mep-rough-in", label: "Open the rough-in checklist" },
    sections: [
      {
        heading: "Drains and vents",
        paragraphs: [
          "Drains work by gravity, so their slope matters. Too flat and waste sits in the pipe; too steep and water runs ahead of solids and leaves them behind. The code's rule is a slope of 1/4 inch per foot for drain pipes 2-1/2 inches in diameter and smaller, and 1/8 inch per foot for pipes 3 to 6 inches. You can check a run with a short level and a tape: over 4 feet, a 1/4-inch slope means the pipe drops 1 inch.",
          "Every drain also needs a vent, a pipe that lets air into the system so water flows freely and the traps under your sinks don't get sucked dry, which would let sewer gas into the house. Vents tie together inside the walls and continue up through the roof. You should see them poking through the roof deck before the roofing goes on.",
          "Check the toilet locations while you're there. Each toilet needs at least 15 inches from its center to a side wall or obstruction, and 21 inches of clear space in front. It's a common squeeze in small bathrooms, and moving a toilet drain after the floor is finished is expensive.",
        ],
      },
      {
        heading: "The tests before the walls close",
        paragraphs: [
          "Plumbing should be tested before it's hidden. The drain and vent system is usually tested by plugging the openings and filling it with water to a 10-foot column, or pressurizing it with 5 psi of air, and holding that for 15 minutes without a drop. The water supply lines are tested at no less than the working pressure of the system, often 80 to 100 psi, also held for 15 minutes.",
          "These tests are routine, but they're also easy to skip when a crew is in a hurry. Ask to see the gauge during the test, or ask for the inspector's signed result. A leaking joint found now costs a few minutes; one found after tile is on costs a bathroom.",
        ],
      },
      {
        heading: "At finish",
        paragraphs: [
          "When the fixtures go in, a few more checks matter. The water to showers and tubs should be limited to 120°F at the valve, to prevent scalding. Showers must be at least 30 by 30 inches inside. And each gas appliance, such as a range, water heater or furnace, needs a shutoff valve within 6 feet of it, so it can be turned off quickly in an emergency or for service.",
          "Finally, run every faucet and flush every toilet, and look under each sink with a flashlight for drips. Small leaks often show up in the first few days of use. Our [final walkthrough guide](/guides/final-walkthrough-punch-list) covers the rest of the handover.",
        ],
      },
    ],
  },
  {
    slug: "final-walkthrough-punch-list",
    title: "Final walkthrough and punch list for a new home",
    description:
      "How to run the final walkthrough on a new house, what to look at outside and inside, what to put on the punch list, and how much money to hold back until every item is finished.",
    updated: U,
    cta: { href: "/stage/exterior-handover", label: "Open the handover checklist" },
    sections: [
      {
        heading: "Before you walk it",
        paragraphs: [
          "The final walkthrough is your last chance to point out problems while you still hold the final payment, so timing and paperwork matter. Make sure the final inspection has passed and the certificate of occupancy has been issued. Walking a house that isn't finished gives you a punch list of things the builder was going to do anyway, and the real problems get lost among them.",
          "If your contract allows it, hold back 5 to 10% of the contract price until the punch list is closed. This is often called retainage. It isn't a penalty. It simply keeps everyone motivated for the last, fiddly 5% of the job, which is often the part that drags on for months once the final cheque has cleared.",
        ],
      },
      {
        heading: "Outside the house",
        paragraphs: [
          "Start with water, because it causes the most expensive problems. The ground should fall at least 6 inches in the first 10 feet away from the house, so rain runs away from the foundation. Siding should sit at least 6 inches above the soil. Downspouts should discharge 4 to 6 feet out from the walls, not right at the foundation. Driveways, walks and patios should slope away from the house at least 1/4 inch per foot.",
          "If you can, walk the outside during or right after rain. Puddles against the foundation or water running toward the house are much easier to fix now, while the grading crew is still around.",
        ],
      },
      {
        heading: "Inside the house",
        paragraphs: [
          "Go room by room and test everything that moves or works: every door, every window, every faucet, every outlet and every switch. Test the smoke and carbon monoxide alarms. Look closely at paint, trim, flooring and cabinets, both for damage and to confirm they're the products you approved. It's not unusual to find a substituted faucet or a different tile, and now is when to raise it.",
          "Bring a roll of blue painter's tape to mark small cosmetic items, and photograph each one. Before you leave, make sure you have the warranties, the appliance manuals and the paint colors and codes for every room. You'll need them sooner than you think.",
        ],
      },
      {
        heading: "Writing the punch list",
        paragraphs: [
          "Write one numbered list, with the room and a photo for each item, and have the builder sign it with a date for completion. Release the held-back money as the list is finished, ideally against a final lien waiver. Our [punch list](/punch-list) tool lets you share the list with your builder through a link so they can mark each item done with a photo, and the [walkthrough lists](/walkthrough) give you the room-by-room checks on your phone.",
        ],
      },
    ],
  },
  {
    slug: "building-in-a-hurricane-zone",
    title: "Building a house in a hurricane zone: what to check",
    description:
      "Where high-wind building rules apply, and the checks that matter most for a new home on the Gulf and Atlantic coasts: roof-to-wall straps, roof deck nailing, a sealed roof deck, shingle nailing, impact windows and the paperwork.",
    updated: U,
    cta: { href: "/stage/dry-in", label: "See the dry-in checklist" },
    sections: [
      {
        heading: "Where hurricane rules apply",
        paragraphs: [
          "All of Florida and Hawaii build to high-wind rules. In Texas, Louisiana, Mississippi, Alabama, Georgia, the Carolinas and Virginia, they apply in the coastal counties. Your permit will list the design wind speed for your lot, and that number drives most of the details below.",
          "Houses rarely fail in a hurricane because a wall blows over. They fail from the top down and the outside in. The roof deck lifts at its edges, a window or garage door breaks, wind pressurizes the inside of the house, and the roof comes off. Almost every high-wind rule is aimed at stopping one link in that chain.",
        ],
      },
      {
        heading: "The checks that matter most",
        paragraphs: [
          "Start where the roof meets the walls. There should be a metal strap or clip at the end of every truss or rafter, tying it down to the wall below, and every nail hole in the strap should be filled. Half-nailed straps are a surprisingly common miss and only take minutes to fix before the walls are covered.",
          "On the roof deck, the sheathing should be nailed every 6 inches, both along the edges of each sheet and across the middle, the field. Then the deck should be sealed: either a self-adhered tape at least 4 inches wide over every seam, or a full self-adhered membrane over the whole roof. If shingles blow off, a sealed deck keeps the rain out of the house. When the shingles go on, high-wind installations call for 6 nails per shingle rather than the usual 4.",
          "Finally, the openings. Windows, doors and the garage door should be impact-rated, or protected by approved shutters. Check the labels on the windows against the window schedule on your plans, because a substituted window without the right rating is easy to miss and expensive to replace.",
        ],
      },
      {
        heading: "The paperwork to keep",
        paragraphs: [
          "Each window, door and garage door should come with a Florida Product Approval number or a Miami-Dade Notice of Acceptance (NOA), which proves it was tested to the required standard. Keep these. Insurers often ask for them, and good documentation of wind mitigation features can reduce your premiums.",
          "Check your flood zone too. If the lot is in a FEMA A or V zone, you'll need an elevation certificate, and the lowest floor will have to be built above a set height. Wind and flood are different risks with different rules, and coastal lots usually have to deal with both.",
        ],
      },
    ],
  },
  {
    slug: "building-in-earthquake-country",
    title: "Building a house in earthquake country",
    description:
      "How the residential code's seismic design categories work, where special earthquake hardware is required, the hold-downs and anchor bolts to check on site, and why the water heater needs straps.",
    updated: U,
    cta: { href: "/stage/framing", label: "See the framing checklist" },
    sections: [
      {
        heading: "Seismic design categories",
        paragraphs: [
          "The residential code sorts every location into a seismic design category from A to E, based on how strong the ground shaking is expected to be. In categories A, B and C, a typical house needs no special earthquake hardware beyond normal good construction. In categories D0, D1, D2 and E, it does.",
          "Much of California, Oregon, Washington, Utah and Alaska falls in category D or E, along with parts of the central US near the New Madrid fault zone around the meeting point of Missouri, Arkansas, Tennessee and Kentucky. Your permit or plans will state the category for your lot.",
        ],
      },
      {
        heading: "How a house resists an earthquake",
        paragraphs: [
          "In an earthquake the ground moves sideways under the house. The house has to move with it as one piece, without sliding off its foundation or racking over. Three things make that happen: anchor bolts that tie the framing to the foundation, shear walls that keep the walls from folding sideways, and hold-downs that stop the ends of those shear walls from lifting. If any one link is missing, the others can't do their job.",
        ],
      },
      {
        heading: "What to check on site",
        paragraphs: [
          "Look for the hold-downs, heavy steel brackets at the ends of each shear wall, and check that they're bolted to the foundation and fully nailed or screwed into the framing. The structural plans show where each one goes.",
          "Look at the anchor bolts along the sill plate. In higher seismic categories, they need square plate washers at least 3 by 3 inches and 0.229 inches thick, rather than ordinary round washers, so the bolt can't pull through the wood. The bolts should be no more than 6 feet apart, or 4 feet apart for houses over two stories.",
          "Finally, the water heater. A tank water heater is heavy and top-heavy, and in an earthquake it can tip over, breaking the gas line and starting a fire. It should have two straps, one in the upper third and one in the lower third of the tank, fastened into studs, not just into drywall.",
        ],
      },
    ],
  },
  {
    slug: "radon-resistant-new-construction",
    title: "Radon in a new house: build it in or test after?",
    description:
      "Which parts of the country have high radon, what a passive radon system involves and why it's far cheaper to build in during construction, and the EPA level at which to add a fan.",
    updated: U,
    cta: { href: "/stage/site-preparation-foundation", label: "See the foundation checklist" },
    sections: [
      {
        heading: "What radon is, and where it's high",
        paragraphs: [
          "Radon is a radioactive gas that comes naturally from uranium in soil and rock. You can't see it or smell it. It seeps into houses through the ground, collects indoors, and over many years of exposure it is the second leading cause of lung cancer after smoking, according to the EPA.",
          "The EPA maps every US county into three zones. Zone 1 has the highest predicted indoor radon levels. Large parts of the Upper Midwest, the Mountain West, Pennsylvania, Ohio and Kentucky are in zone 1, but high readings turn up everywhere, even in zone 3 counties, because radon varies from lot to lot.",
        ],
      },
      {
        heading: "Why it's worth building in",
        paragraphs: [
          "A passive radon system costs little when the house is being built, because most of it is just a pipe and some gravel that go in before the slab is poured. Adding a system to a finished house means drilling through the slab and running a pipe up through finished rooms or along the outside wall. That's why building it in makes sense, especially in zone 1.",
          "The system has three parts. Under the slab, there's about 4 inches of clean gravel, with the plastic sheet over it sealed at the seams and edges. A 3- or 4-inch vent pipe runs from that gravel layer up through the house and out at least 12 inches above the roof, letting soil gas escape before it can get indoors. And there's an electrical outlet in the attic near the pipe, so a fan can be added later if needed.",
        ],
      },
      {
        heading: "Test after you move in, either way",
        paragraphs: [
          "Every new house should be tested once you've moved in, whether or not it has a system. Test kits are inexpensive, and the result is the only way to know. If the reading is 4 picocuries per liter (pCi/L) or higher, the EPA recommends fixing it. In a house with a passive pipe already in place, that usually just means adding a small fan in the attic, which turns the passive system into an active one and pulls the gas out far more effectively.",
        ],
      },
    ],
  },
  {
    slug: "termite-treatment-new-construction",
    title: "Termite treatment for new construction",
    description:
      "When termite protection goes in on a new house, the difference between soil treatment and bait systems, the clearances that keep termites away from the framing, and the paperwork to get.",
    updated: U,
    cta: { href: "/stage/site-preparation-foundation", label: "See the foundation checklist" },
    sections: [
      {
        heading: "Timing is everything",
        paragraphs: [
          "In termite country, which covers much of the South, the Southwest and California, protection has to go in at the right moment, and that moment comes early. If the house is getting a soil treatment, the soil is treated after the forms and fill are ready and before the slab is poured. Once the concrete is on, it can't be redone the same way, because the soil it needs to reach is underneath.",
          "The alternative is a bait system: a ring of monitoring stations installed in the ground around the house, checked regularly and baited when termites are found. Bait systems can go in later and can be serviced for years, but they need an ongoing contract. Some builders use both.",
        ],
      },
      {
        heading: "What to check",
        paragraphs: [
          "Make sure the treatment is done by a licensed pest-control company and is booked before the concrete truck, so the two don't collide on the schedule. Afterwards, ask for the written certificate. It should show the date, the product used and the terms of the warranty. Lenders and future buyers often ask for it, and it's very hard to get months later.",
          "Then look at the clearances, which keep termites from reaching the house in the first place. Wood framing should be at least 8 inches above exposed soil, and siding at least 6 inches above it. Watch for these being lost at the end of the job, when landscaping and mulch get piled up against the walls. Our [foundation checklist](/guides/foundation-inspection-checklist) covers the other checks before a slab pour.",
        ],
      },
    ],
  },
  {
    slug: "bedroom-egress-window-requirements",
    title: "Bedroom egress window requirements",
    description:
      "The minimum opening size, width, height and sill height for bedroom escape windows under the residential code, what basement bedrooms need, and the mistakes that fail inspection.",
    updated: U,
    cta: { href: "/stage/dry-in", label: "See the window checks" },
    sections: [
      {
        heading: "Why every bedroom needs one",
        paragraphs: [
          "An egress window is the second way out of a bedroom in a fire, and the way a firefighter in gear gets in. The rules are about one thing: making sure a person can actually climb through it. Every sleeping room needs one, including bedrooms in basements.",
        ],
      },
      {
        heading: "The numbers",
        paragraphs: [
          "The 2021 International Residential Code sets the rules in section R310. The window needs a net clear opening of at least 5.7 square feet, measured when it's fully open, not the size of the glass. On the ground floor, 5.0 square feet is allowed. The opening has to be at least 20 inches wide and at least 24 inches high, and the sill can be no more than 44 inches above the floor, so someone can reach it and climb out.",
          "Basement bedrooms need an escape window or a door to the outside too. If it's a window below ground level, it needs a window well big enough for someone to climb out of, often with a ladder or steps built in.",
        ],
      },
      {
        heading: "The mistakes that fail inspection",
        paragraphs: [
          "The most common one is a window that meets the area requirement but not the width. A tall, narrow casement or a double-hung window can have enough square footage on paper and still be less than 20 inches wide when open. Check the manufacturer's net clear opening dimensions, not just the window size.",
          "Another is a sill raised above 44 inches, often to fit a bed or dresser under the window. And a third happens late in the build, when the window supplier substitutes a different series with a smaller opening. Check the window labels against the window schedule on your plans during dry-in, while it's still easy to change.",
        ],
      },
    ],
  },
  {
    slug: "do-i-need-a-private-inspector",
    title: "Do I need a private inspector if the city inspects my new house?",
    description:
      "What city building inspections cover and what they don't, the places in the US where houses get no inspections at all, and when hiring a private phase inspector is worth the money.",
    updated: U,
    cta: { href: "/inspections", label: "Track your inspections" },
    sections: [
      {
        heading: "What the city actually checks",
        paragraphs: [
          "If your house is being built with a permit, a building inspector from the city or county will visit at a few set points: usually the footings, the framing, the plumbing, electrical and mechanical rough-ins, sometimes the insulation, and a final inspection. It's tempting to assume that means someone is looking after your house. In a narrow sense they are.",
          "But the city inspector's job is to check that the work meets the minimum requirements of the building code, mostly for life safety. They don't check your contract, your plans beyond what the permit covers, the products you selected, or the quality of the workmanship above the code minimum. Inspectors are often busy, with many sites a day, and a visit can last only a few minutes. Passing inspection means the house meets code. It doesn't mean it was built the way you paid for.",
        ],
      },
      {
        heading: "Places with no inspections at all",
        paragraphs: [
          "In some parts of the country there's no city inspection to rely on. Unincorporated areas of Texas, outside city limits, often have no residential building inspections. Several states have no statewide residential building code, including Arizona, Colorado, Kansas, Missouri and Wyoming, and in their rural areas, as in most Vermont towns, houses may never be inspected. In those places, a private inspector is the only independent check on your house.",
        ],
      },
      {
        heading: "When a private inspector is worth it",
        paragraphs: [
          "For most custom homes, a private inspector earns their fee at four moments: before the foundation pour, at framing, before drywall, and at the end. Those are the points just before major work gets covered. A three-visit program usually costs a small fraction of the house, and it's often the difference between finding a problem with a tape measure and finding it with a saw.",
          "It's especially worth it if you can't get to the site often, if you're building in a place with no inspections, or if this is your first build. When you hire, look for someone with specific new-construction or phase-inspection experience, not just resale home inspections, and ideally an ICC residential inspector certification. Ask to see a sample report from a pre-drywall inspection.",
          "Whether or not you hire one, our [inspections tracker](/inspections) helps you keep track of what's been inspected, what passed and what's still open, and the [pre-drywall checklist](/guides/pre-drywall-walkthrough-checklist) shows what to look at yourself.",
        ],
      },
    ],
  },
  {
    slug: "how-to-handle-change-orders",
    title: "How to handle change orders on a new home",
    description:
      "What a change order should contain, how to keep changes from blowing the budget, how builders mark them up, and when to say no.",
    updated: U,
    cta: { href: "/tools/change-order-markup", label: "Check a change order's markup free" },
    sections: [
      {
        heading: "Why change orders cause so much trouble",
        paragraphs: [
          "Almost every build has changes. You see the framing and want a bigger window. The kitchen layout feels tight. The tile you chose is discontinued. Each change on its own seems small, and the builder often says yes on the spot. The trouble comes months later, when a stack of small changes arrives on the final bill at prices nobody remembers agreeing to.",
          "The fix isn't to avoid changes. It's to handle every one of them the same way, in writing, before the work happens.",
        ],
      },
      {
        heading: "What every change order should contain",
        paragraphs: [
          "A proper change order describes exactly what is changing, in writing, and refers to the plan sheet it affects. It states the price, including the credit for anything that's being removed; if you swap one window for a larger one, you should be paying the difference, not the full price of the new one. It states the effect on the schedule, because some changes add days or weeks. And it has your signature on it before the work starts.",
          "That last part is the one that gets skipped. Make it a rule from the first day, ideally written into the contract: no change happens without a signed, priced change order. A good builder will welcome it, because it protects them from disputes too.",
        ],
      },
      {
        heading: "Keeping changes under control",
        paragraphs: [
          "The most expensive changes come after framing, when the change has to ripple through work that's already done. The best protection is to make your selections early, before framing starts, and to stick with them unless there's a real reason to change.",
          "Keep a running total of every approved change against your budget, so you always know what the house costs today rather than what it cost on signing day. Our [change orders](/changes) page does the adding for you. Watch for vague items, such as “extra concrete” or “additional framing,” with no quantity or measurement. Ask how much, where, and why.",
          "Finally, check the markup. Most contracts let the builder add a percentage to the cost of change orders for overhead and profit, and that percentage varies widely. Our [markup calculator](/tools/change-order-markup) shows what a change order would cost at different markups, so you can see whether yours is reasonable.",
        ],
      },
    ],
  },
  {
    slug: "building-in-wildfire-country",
    title: "Building a house where wildfires happen",
    description:
      "How embers ignite most houses lost in wildfires, and the ember-resistant roof, vents, eaves and landscaping to build into a new home in a high wildfire-risk area.",
    updated: U,
    cta: { href: "/stage/dry-in", label: "See the dry-in checklist" },
    sections: [
      {
        heading: "Embers are the main threat",
        paragraphs: [
          "Most people picture a wall of flame reaching a house. In reality, most homes lost in wildfires are lit by embers: burning fragments carried ahead of the fire by the wind, sometimes a mile or more. They land on the roof, collect in gutters, or blow in through vents into the attic, and start fires that destroy houses the main fire never touches.",
          "That's good news for anyone building, because embers can be designed against. FEMA's National Risk Index rates the wildfire risk for every county in the US, and if yours is high, the details below are worth building in from the start.",
        ],
      },
      {
        heading: "What to build into the house",
        paragraphs: [
          "The roof matters most, because it's the biggest surface embers land on. Choose a Class A fire-rated roof, the highest rating. Metal, tile and many asphalt shingle products qualify.",
          "Vents are the next weak point. Standard attic and crawlspace vents let embers straight in. They should be covered with metal mesh no larger than 1/8 inch, or replaced with listed ember-resistant vents designed to block embers while still letting air through. Enclosed eaves, with the underside of the roof overhang boxed in, stop embers from collecting in the gaps. Metal gutter guards keep dry leaves out of the gutters, where an ember can easily start a fire right at the roof edge.",
        ],
      },
      {
        heading: "Around the house",
        paragraphs: [
          "The first 5 feet around the walls should have nothing that burns: no bark mulch, no firewood, no wood fence attached to the house. Gravel, pavers and bare soil are the safest choices. A wood fence that touches the house acts like a fuse leading the fire straight to the wall.",
          "Further out, to about 30 feet, plants should be spaced apart and trimmed, with lower branches removed and dead material cleared, so a fire on the ground can't climb into trees and spread to the house. It's ongoing work rather than a one-time job, but it's the difference between a house firefighters can defend and one they can't.",
        ],
      },
    ],
  },
];
