/**
 * Guides for renovations, additions, buyers of production homes, and money questions.
 * Rules cited: EPA Renovation, Repair and Painting Rule (40 CFR 745 Subpart E); FEMA substantial
 * improvement (44 CFR 59.1); 2021 IRC R314.2.2 and R315.2.2 (alarms in alterations).
 * Paragraphs may contain [links](/path) and **bold**. Read time is computed in guides.js.
 */

const U = "2026-12-12";

export const ownerGuides = [
  {
    slug: "lead-paint-rules-renovating-old-house",
    topic: "renovation",
    title: "Renovating a house built before 1978: the lead paint rules",
    description:
      "What the EPA lead-safe rule requires from your contractor, when the 6 and 20 square foot thresholds apply, which methods are banned, and what you should see on site from the first day.",
    updated: U,
    cta: { href: "/project", label: "Add your house and get the lead-safe checks" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "If your house was built before 1978 and you are paying a contractor to sand, cut, scrape or demolish painted surfaces, federal law requires that contractor to be a lead-safe certified firm, with a certified renovator directing the work. The rule is the EPA's Renovation, Repair and Painting Rule, usually called the RRP rule. Some states run their own version, with the same core requirements and sometimes stricter ones.",
          "The reason is simple and serious. Lead was common in house paint until it was banned for residential use in 1978, and most of it is still there, under newer coats. Left alone it does little harm. Sand it, cut it or knock out a wall, and it turns into fine dust that settles on floors and windowsills and gets into the air. That dust is invisible, and it is especially harmful to young children and pregnant women. Ordinary demolition spreads it through the whole house, which is exactly what the rule is designed to stop.",
        ],
      },
      {
        heading: "When the rule applies to your project",
        paragraphs: [
          "The rule covers housing built before 1978, unless the paint has been tested by a certified professional and found to be lead-free. It kicks in when the work disturbs more than 6 square feet of painted surface in a room inside the house, or more than 20 square feet on the outside. Those thresholds are smaller than they sound: cutting a doorway, replacing a stretch of trim or opening a wall for new wiring can easily cross them.",
          "Window replacement is a special case. Any window replacement in a pre-1978 house falls under the rule, whatever the size, because old window frames and sashes are among the worst sources of lead dust.",
          "The rule applies to paid work by contractors, landlords and property managers. If you do the work yourself on your own home, the federal rule doesn't apply to you, but the dust is just as dangerous, and the same methods will protect your family.",
        ],
      },
      {
        heading: "What a certified contractor must do",
        paragraphs: [
          "Before work starts, the contractor should hand you the EPA's “Renovate Right” pamphlet, which explains the risks and the rule. They must be an EPA or state certified firm, and they must assign a certified renovator to your job, someone who has taken the training and is responsible for making sure it is followed.",
          "On site, the work area should be sealed off with plastic sheeting. The floor is covered, doorways are sealed, and heating and cooling vents in the area are closed off so dust can't travel through the ducts to the rest of the house. At the end, the cleanup uses HEPA vacuums and wet wiping rather than dry sweeping, and the cleaning is verified before the plastic comes down. The firm also has to keep records showing the rule was followed on your job.",
        ],
      },
      {
        heading: "Methods that are not allowed",
        paragraphs: [
          "Three methods are banned on painted surfaces in covered housing because of how much lead they release. Burning or torching paint with an open flame is out. So is power sanding, grinding or planing, unless the tool has a shroud connected to a HEPA vacuum. And heat guns can't run at 1,100 °F or higher, because at that temperature lead vaporizes into fumes.",
          "If you see a crew dry-sanding old trim or using a torch to strip a window frame, that's a reason to stop the work on the spot.",
        ],
      },
      {
        heading: "What to check before and during the job",
        paragraphs: [
          "Before you sign, ask the contractor for their firm's certification number and look it up on the EPA's lead-safe firm locator. It takes two minutes and it's the single best filter you have. Ask who the certified renovator on your job will be.",
          "On the first day of work, look for plastic on the floor and over the doorways, and covered vents in the work area. During the job, watch for dust drifting into rooms you are living in, and keep children and pets well away from the work area. If something looks wrong, ask before the next day's work starts. Our guide to [living in your house during a renovation](/guides/living-in-house-during-renovation) covers the rest of the day-to-day.",
        ],
      },
    ],
  },
  {
    slug: "renovation-hidden-damage-contingency",
    topic: "renovation",
    title: "Hidden damage in a renovation: how much to set aside, and what the contract should say",
    description:
      "Rot, old wiring and termite damage show up once walls open. How much contingency to budget for a renovation, and how to write the contract so surprises are priced and agreed before they are fixed.",
    updated: U,
    cta: { href: "/contract", label: "Check your contract for a hidden-conditions clause" },
    sections: [
      {
        heading: "Why renovations go over budget",
        paragraphs: [
          "A new house starts with nothing hidden. A renovation starts by opening walls, floors and ceilings that nobody has looked inside for decades, and the contractor's price was written before anyone could see in there. So when the old tile comes off and the subfloor under the shower turns out to be soft with rot, or the wall you're removing has wiring with no ground in it, the budget changes on the spot.",
          "The common finds are well known: rot around tubs, showers, toilets and exterior doors; sagging or notched joists; termite damage in sills and plates; ungrounded or undersized wiring; old galvanized water pipe that is close to the end of its life; and, in older houses, asbestos in floor tile, pipe insulation or textured ceilings. None of these can be ignored once they're found, because the new work has to sit on something sound.",
        ],
      },
      {
        heading: "How much to set aside",
        paragraphs: [
          "Many owners hold back 10 to 20 percent of the renovation budget as a contingency. Plan toward the high end for older houses, for wet rooms such as bathrooms and kitchens, and for any work that opens exterior walls or the roof. On a $120,000 renovation, that's $12,000 to $24,000 that you plan not to spend but can if you have to.",
          "The important word is “plan.” A contingency only works if it's money you don't count on for finishes. If it's already earmarked for a nicer countertop, the first piece of rot turns into a fight between fixing the house and getting the kitchen you wanted.",
        ],
      },
      {
        heading: "What the contract should say about hidden conditions",
        paragraphs: [
          "Look for a concealed or unforeseen conditions clause, and read it carefully. A good one says that when hidden damage is found, work on that item stops and you are told straight away. You get to see the problem, with photos, before anything is covered again. You get a written price for the fix, and you sign it as a change order before the extra work is done.",
          "Be careful with open-ended “time and materials” language for hidden work. Paying for the actual time and materials can be fair, but without a cap you agreed to, it's a blank cheque. Ask for a not-to-exceed number on each item. Our guide to [handling change orders](/guides/how-to-handle-change-orders) explains how to keep these in writing, and the [contract review](/contract) will point out whether your contract has a hidden-conditions clause at all.",
        ],
      },
      {
        heading: "What to do before demolition",
        paragraphs: [
          "Photograph every room in the work area before anything is torn out, so the existing condition is on record. If the house is old enough, test materials that will be removed for asbestos, and check for lead paint if it was built before 1978; our [lead paint guide](/guides/lead-paint-rules-renovating-old-house) explains the rules.",
          "Then ask your contractor a simple question: based on the age of this house, what do you expect to find? An experienced renovator will already have a list, and often a rough price for each item. That conversation turns surprises into things you saw coming, which is most of what a contingency is for.",
        ],
      },
    ],
  },
  {
    slug: "living-in-house-during-renovation",
    topic: "renovation",
    title: "Living in your house during a renovation: dust, water, power and safety",
    description:
      "How to keep construction dust out of the rooms you use, plan for water and power shutoffs, live without a kitchen for a while, and keep smoke and carbon monoxide alarms working while the house is torn up.",
    updated: U,
    cta: { href: "/project", label: "Set up your renovation" },
    sections: [
      {
        heading: "Dust is the thing you'll notice most",
        paragraphs: [
          "Anyone who has lived through a renovation will tell you about the dust. It's fine, it travels, and it gets everywhere, mostly carried by the heating and cooling system to rooms nowhere near the work. The good news is that most of it can be stopped. The bad news is that it only works if the contractor sets up for it on the first day, before the first wall comes down.",
          "Ask what the dust plan is before you sign. A careful contractor will put up plastic dust walls with zippered doors between the work area and the rest of the house. They'll seal the supply and return grilles in the work area so the system doesn't pull dust into the ducts, and you should change the furnace filter more often than usual while the work goes on. They'll lay floor protection along the path the crew walks through your house, and they'll clean up at the end of each day rather than once a week.",
        ],
      },
      {
        heading: "Water, power and life without a kitchen",
        paragraphs: [
          "Plumbing and electrical work means the water or power will be off at times. Agree in writing how much notice you'll get and how long a typical shutoff will last. A morning without water is an inconvenience with a day's notice and a real problem without one.",
          "If the kitchen is part of the job, set up a temporary one somewhere else in the house before demolition. A microwave, a hot plate or induction burner, a small fridge and a utility sink or a bathroom sink for washing up will carry you a long way. Ask the contractor which weeks you'll be without a kitchen, then add a couple, because kitchens are the room most likely to slip while waiting for cabinets or countertops.",
        ],
      },
      {
        heading: "Keeping everyone safe",
        paragraphs: [
          "Smoke and carbon monoxide alarms often get covered with plastic or bags during dusty work so they don't go off all day. That's fine during working hours, but the covers have to come off at the end of each day. Make it a habit to check them yourself before bed.",
          "Exits should never be blocked by materials, tools or debris, and children and pets should stay out of the work area entirely. That matters most in a house built before 1978, where the dust may contain lead; see our [lead paint guide](/guides/lead-paint-rules-renovating-old-house). When the work requires a permit, the code also expects smoke and CO alarms to be brought up to current rules before the final inspection (2021 IRC R314.2.2 and R315.2.2), so you may end up with new alarms as part of the job.",
        ],
      },
      {
        heading: "Small things that make it bearable",
        paragraphs: [
          "Agree on working hours and on which entrance the crew uses. Ask for one point of contact, ideally someone who will answer a text the same day. Keep a running note of questions and raise them together rather than one at a time on the stairs. And take photos of each room before work starts, which helps if anything in the parts of the house you're living in gets damaged along the way.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-remodel-checklist",
    topic: "renovation",
    title: "Kitchen remodel checklist: what to check at each stage",
    description:
      "A stage-by-stage kitchen remodel guide for homeowners: the decisions to make before demolition, what to check while the walls are open, cabinets and countertops, and the final walkthrough before the last payment.",
    updated: U,
    cta: { href: "/project", label: "Get your kitchen checklist" },
    sections: [
      {
        heading: "Most kitchen problems start before demolition",
        paragraphs: [
          "A kitchen remodel goes wrong most often when decisions arrive late. The plumber needs to know where the sink goes. The electrician needs to know what the appliances are. The cabinet order takes weeks to arrive. If any of those choices are still open when the walls come down, the job either stalls or gets built around guesses.",
          "So choose your appliances first: the models, the sizes, and gas or electric. They decide where outlets, gas lines and vents go. Settle the cabinet layout next, because it sets where the sink drain, the water lines and most of the outlets end up. Cabinets often take six to ten weeks to arrive, so they should be ordered early.",
          "Decide where the range hood will vent. It has to go outside the house, not into the attic or a wall cavity, and the route the duct takes can affect the cabinets above the range. Finally, write every allowance in the contract next to what you have actually chosen, so you know about any overage before the work starts. The [allowance checker](/tools/allowances) shows typical price ranges.",
        ],
      },
      {
        heading: "While the walls are open",
        paragraphs: [
          "Rough-in is your one chance to check what will be hidden. Walk the room with your cabinet plan and look at the electrical boxes. Code requires outlets at regular intervals along the countertop, protected by GFCI, and appliances like the dishwasher, disposal, microwave and refrigerator often need their own circuits. Check that those circuits are there, especially anything you added, like an outlet in the island or under-cabinet lighting.",
          "Find the sink drain and water lines and make sure they sit where the cabinet plan puts the sink. Ask for the plumbing to be pressure-tested before the walls close. Look for blocking in the walls behind the upper cabinets and any heavy open shelves, so they have solid wood to fasten to.",
          "Then photograph every open wall, tagged by wall, before insulation and drywall go on. You'll be glad of it the first time you want to add a shelf or find where a pipe runs.",
        ],
      },
      {
        heading: "Cabinets and countertops",
        paragraphs: [
          "When the cabinets go in, check that they are level and shimmed rather than following a sloping floor, that they are screwed into studs, and that the doors and drawer fronts line up with even gaps. Small misalignments are easy to adjust now and annoying forever if they're left.",
          "Countertops should be templated after the cabinets are installed, not from the drawings, so they fit the cabinets as built. Before the fabricator cuts, agree where the seams will go; a seam right in front of the sink or across a busy prep area isn't a defect, but it's something you should choose rather than discover. Once installed, look for gaps, lifting or uneven seams.",
        ],
      },
      {
        heading: "Before the final payment",
        paragraphs: [
          "Test everything. Run each appliance, open every faucet, and put the dishwasher through a full cycle. Then get down with a flashlight and look under the sink for drips, because slow leaks there are common in the first weeks and can quietly ruin a new cabinet base.",
          "Make a written punch list of anything that isn't right and hold the last payment until it's done, with a lien waiver for that payment. The [punch list](/punch-list) lets you share the list with your contractor so they can mark items fixed with a photo.",
        ],
      },
    ],
  },
  {
    slug: "home-addition-checklist",
    topic: "addition",
    title: "Home addition checklist: joining new work to the old house",
    description:
      "Where home additions most often go wrong and what to check: the new foundation next to the old one, opening the existing wall, matching floor heights, and flashing where old and new roofs meet.",
    updated: U,
    cta: { href: "/project", label: "Set up your addition" },
    sections: [
      {
        heading: "An addition is a small house built against an old one",
        paragraphs: [
          "The new part of an addition is usually built the same way as any new house, and it tends to go fine. The trouble is almost always at the joints: where the new foundation meets the old one, where the existing wall was opened up, where the two floors have to line up, and where the new roof ties into the old. Those are the places to watch, and they're also the places where a crack, a step or a leak shows up a year after you move into the new space.",
        ],
      },
      {
        heading: "The foundation next to the house",
        paragraphs: [
          "The new footing has to do everything any new footing does: go below the frost line in cold climates and sit on undisturbed, firm soil. Our guide to [footing depth](/guides/how-deep-should-footings-be) explains the rules.",
          "What makes an addition different is the existing house right next to the hole. Digging alongside it mustn't undermine the old footing, and soil should never be removed from under it. If the excavation looks like it's going deeper than the existing footing and right up against it, ask how it will be protected.",
          "The connection between the two foundations should be built exactly as the engineer drew it. Sometimes that means steel dowels drilled and epoxied into the old foundation to tie them together. Sometimes it means the opposite, a joint deliberately left free so the two parts can move separately. Either can be right. What isn't right is improvising on site.",
        ],
      },
      {
        heading: "Opening the existing wall",
        paragraphs: [
          "Most additions involve removing part of an exterior wall to connect the old house to the new rooms. If that wall carries load, temporary support walls have to go in before it comes out. The new beam should be the size and type on the plans, and it must bear on posts that carry the load all the way down to the foundation, not just onto the floor.",
          "Pay attention to the old house in the days after the wall is opened. New cracks in drywall, especially above doors and windows, or doors that suddenly stick, are signs that something is moving. That's a reason to stop and ask before the work goes further.",
        ],
      },
      {
        heading: "Floors, roofs and the gap in between",
        paragraphs: [
          "Unless the plans show a step, the finished floors of the old and new parts should meet flush at the opening. It's easy to get wrong because the new floor system is often a different depth from the old one, and once the subfloor is down it's very hard to change. Check it at framing, with a level across the opening.",
          "Where the new roof meets an old wall, the joint needs step flashing at each course of shingles and counterflashing tucked behind the existing siding. Caulk alone isn't a flashing detail; it's a leak on a delay. Where two roofs meet, the new underlayment should run under the old roofing so water is carried out of the joint rather than into it.",
          "Finally, look at the gap between old and new framing before insulation goes in. It should be air-sealed. If it isn't, the joint becomes a draft path and the place where the new room always feels a little colder than the rest of the house.",
        ],
      },
    ],
  },
  {
    slug: "can-my-house-take-a-second-story",
    topic: "addition",
    title: "Can my house take a second story? What an engineer checks",
    description:
      "Before you add a second story: what a structural engineer looks at in the existing foundation and walls, what usually needs strengthening, and the questions to ask before you commit.",
    updated: U,
    cta: { href: "/project", label: "Set up a second-story addition" },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Sometimes, but you can't know without a structural engineer. A one-story house was designed to carry a roof. A second story adds a whole new floor, walls, a new roof, furniture, people and, in cold places, a snow load, and all of that has to travel down through the existing walls and posts to the existing foundation. Whether the house can carry it depends on how it was built, and that can only be judged by someone who looks.",
          "It's worth getting that answer early, before you spend money on architectural drawings. An engineer's assessment of the existing house costs far less than finding out halfway through design that the foundation needs replacing.",
        ],
      },
      {
        heading: "What the engineer looks at",
        paragraphs: [
          "The foundation comes first. The engineer will want to know the size and depth of the footings and what kind of soil they sit on, sometimes digging a test hole beside the house to see. A footing that was perfectly adequate for one story may be too small for two.",
          "Next is the load path: the walls and posts that will carry the new floor, and how the weight gets from there down to the footings. Interior walls that were never meant to be structural may have to become structural, and that changes what's under them.",
          "The existing ceiling joists matter too. They were sized to hold up a ceiling and some insulation, not to be a floor that people walk on, so they're rarely strong enough as they are. Finally, the engineer checks bracing against wind and, in earthquake areas, the shear walls and hold-downs a taller house needs.",
        ],
      },
      {
        heading: "What usually has to be added",
        paragraphs: [
          "Most second-story additions need a new floor system, either new joists sistered beside the old ceiling joists or a completely new floor built over them. Many need new beams and posts, sometimes with new footings dug under them inside the house. And most need strengthened or new shear walls and hold-downs, because a taller house catches more wind and, in seismic areas, moves more in an earthquake.",
          "None of this means the project is a bad idea. It means the cost of strengthening belongs in your budget from the start rather than appearing as a surprise.",
        ],
      },
      {
        heading: "What to ask for, and what to watch",
        paragraphs: [
          "Ask for the engineer's written report on the existing house, and stamped plans that show every piece of strengthening. On site, check that the new posts, beams and footings are actually built before the new floor goes on top of them, and compare them with the plans.",
          "Plan for the house to be partly open to the weather while the old roof comes off and the new one goes on. Ask the contractor exactly how they'll keep it dry in between, what happens if rain is forecast, and whether you'll need to move out for part of the job. Our [home addition guide](/guides/home-addition-checklist) covers the rest of the checks.",
        ],
      },
    ],
  },
  {
    slug: "buying-new-construction-from-builder-inspections",
    topic: "buyer",
    title: "Buying a new home from a builder: the inspections you should insist on",
    description:
      "Production builders limit site access. How to get your own inspector in before drywall and before closing, what to put in the purchase agreement, and how to run the three walkthroughs that matter.",
    updated: U,
    cta: { href: "/project", label: "Set up your new home purchase" },
    sections: [
      {
        heading: "Why a brand-new house still needs an inspector",
        paragraphs: [
          "Many buyers of a new home skip the inspection. The house is new, it passed city inspections, and the builder has a warranty. It's an understandable choice and a costly one. The city inspects for the code minimum at a handful of fixed points, focused on life safety. That isn't the same as someone checking the house for you, against the plans and the upgrades you paid for, with time to look closely.",
          "Production builders build quickly with many crews, and things get missed: a disconnected duct, a missing strap, insulation that was never finished in one corner of the attic. Most of these are easy to fix before drywall and before closing, and much harder afterwards.",
        ],
      },
      {
        heading: "Get access written into the purchase agreement",
        paragraphs: [
          "The time to secure your right to inspect is before you sign. Production builders often limit site access for safety and scheduling reasons, and if the agreement is silent you may find yourself unable to get an inspector in until the final walkthrough. Ask for written access for you and a licensed home inspector at least before drywall and before closing, with a stated amount of notice.",
          "While you're reading the agreement, make sure the builder's warranty document is attached, with its terms for workmanship, systems and structure. Every design-center upgrade should be listed with its price, along with the deposit and the date choices become final. And look for the completion date and what happens if it slips, because delays on production homes are common.",
        ],
      },
      {
        heading: "The three walkthroughs",
        paragraphs: [
          "The **pre-drywall walkthrough** is the most valuable inspection on a new home. Framing, wiring, plumbing, ducts and insulation are all visible for the last time. Go with your inspector if you can, and photograph every wall and ceiling yourself regardless. Our [pre-drywall checklist](/guides/pre-drywall-walkthrough-checklist) explains what to look at.",
          "The **pre-closing walkthrough** should happen a few days before closing, not on the morning of, so there's time to fix what you find. Bring your inspector and a roll of painter's tape to mark cosmetic issues. Leave with a signed punch list and a date for each item.",
          "The **11-month walkthrough** happens just before the one-year workmanship warranty ends. After a year of living in the house, settling cracks, sticking doors and small leaks show up. Walk the house again and send one written list; our [11-month warranty guide](/guides/eleven-month-warranty-walkthrough) explains how.",
        ],
      },
      {
        heading: "What it costs",
        paragraphs: [
          "A single pre-drywall inspection usually costs a few hundred dollars. A three-phase program, covering the foundation before the pour, the house before drywall, and a final inspection, typically runs from about $1,200 to $2,500 depending on the area and the size of the house. On a house costing hundreds of thousands of dollars, it's a small price for someone experienced to look at the parts you will never see again.",
        ],
      },
    ],
  },
  {
    slug: "lien-waivers-explained",
    topic: "money",
    title: "Lien waivers explained: conditional vs unconditional",
    description:
      "Why paying your builder in full can still leave you with a lien on your house, how conditional and unconditional waivers work with each payment, and who you should collect them from.",
    updated: U,
    cta: { href: "/lien-waivers", label: "See which states have their own waiver forms" },
    sections: [
      {
        heading: "Why a paid builder can still leave you with a lien",
        paragraphs: [
          "Here is the part of building that surprises almost everyone. In every US state, the subcontractors and suppliers who worked on your house can file a lien against it if they aren't paid, even if you paid your builder every dollar you owed. If the builder takes your payment and doesn't pass it on to the framer or the lumber yard, they can come after the house, and you can end up paying twice for the same work.",
          "A lien waiver is the protection. It's a short document in which a contractor or supplier states that they've been paid a certain amount and give up their right to file a lien for it. Collected with each payment, waivers close that gap.",
        ],
      },
      {
        heading: "Conditional and unconditional waivers",
        paragraphs: [
          "There are two kinds, and the difference is timing. A **conditional waiver** says, in effect, “I give up my lien rights for this amount once this payment clears.” It protects both sides: you get the waiver before you hand over the money, and the contractor doesn't give up anything until they're actually paid. Collect it before you pay.",
          "An **unconditional waiver** says “I have been paid this amount and give up my lien rights for it,” with no conditions attached. Collect it after the payment has cleared. A contractor shouldn't sign an unconditional waiver before they're paid, and you shouldn't treat a conditional waiver as final.",
          "Waivers also come as progress waivers, covering one payment, and final waivers, covering the whole job. Before you release the last payment, you want final, unconditional waivers from everyone who matters.",
        ],
      },
      {
        heading: "Who to collect them from",
        paragraphs: [
          "Start with the builder, then the major subcontractors and suppliers whose work that payment covers. On a typical house that means the framer, plumber, electrician, HVAC contractor and roofer, plus the lumber yard and any other large supplier. These are the parties with enough money at stake to file a lien.",
          "Several states require specific statutory forms, including California and Texas, and a waiver on the wrong form may not hold up. Our [lien waiver page](/lien-waivers) lists the states with their own forms.",
        ],
      },
      {
        heading: "Make it routine from day one",
        paragraphs: [
          "The easiest way to collect waivers is to make them part of how every draw works, written into the contract: each payment is released against conditional waivers for that draw and unconditional waivers for the previous one. Once it's routine, nobody takes it personally. A builder who pays their trades on time won't object, and a builder who does object is telling you something worth knowing. The [payments tracker](/payments) shows which payments are still missing a waiver and reminds you before the next one is due.",
        ],
      },
    ],
  },
  {
    slug: "eleven-month-warranty-walkthrough",
    topic: "money",
    title: "The 11-month warranty walkthrough: what to check before year one ends",
    description:
      "Most builders cover workmanship for a year. What to inspect around month 11, how to write and send the list, and how the typical 1, 2 and 10-year builder warranty terms work.",
    updated: U,
    cta: { href: "/warranty", label: "Open the warranty checklist" },
    sections: [
      {
        heading: "Why month 11",
        paragraphs: [
          "Many builder warranties follow the same pattern: one year for workmanship and materials, two years for the plumbing, electrical and HVAC systems, and ten years for major structural defects. The first year is the one that covers the most everyday problems, and it's also the one owners most often let slip by.",
          "A new house moves during its first year. The lumber dries out, the house settles, and it goes through a full cycle of heating and cooling. That's when drywall cracks, doors start sticking and small leaks appear. By month 11 most of these have shown themselves, and you still have a few weeks to write them up and send them before the workmanship warranty ends.",
        ],
      },
      {
        heading: "What to look at",
        paragraphs: [
          "Start with the walls and ceilings. Look for cracks at the corners of doors and windows and along ceiling joints, and for nail pops, the small round bumps where a drywall fastener has pushed through. Then open and close every door. Doors that stick, rub or no longer latch are a common sign of settling. Walk the floors and listen for squeaks, and look for any dips.",
          "Check the wet areas. Look at the ceilings under bathrooms and under roof valleys for stains, and look closely at the caulk and grout around tubs and showers, where cracks let water into the wall. Outside, watch what happens in a rain: gutters should carry water away and the ground should slope away from the house, not toward it.",
          "Finally, check the systems. Every room should heat and cool reasonably evenly. Test every outlet, and press the test buttons on GFCI outlets and AFCI and GFCI breakers to make sure they trip and reset. Our [warranty checklist](/warranty) walks you through the house room by room.",
        ],
      },
      {
        heading: "How to send the list",
        paragraphs: [
          "Send one list, not a stream of separate complaints. Number each item, describe it in a sentence, name the room and attach a photo. Send it by email, or by whatever method your warranty document names, well before the first year ends. Keep a copy, and ask for a date for each repair.",
          "Your warranty document sets the real terms and deadlines, so read it before you start. Some builders require claims through a portal or on a form, and some exclude cosmetic items after a certain point. Knowing the rules makes the list harder to brush aside.",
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
