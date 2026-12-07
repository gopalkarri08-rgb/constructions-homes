import "server-only";
import { item, sub } from "./define";

/**
 * Checks for work on or against an existing house: renovations and attached additions.
 * BEFORE_WORK is placed at the top of the project's first stage (see stageFor).
 * Lead: EPA Renovation, Repair and Painting Rule, 40 CFR 745 Subpart E.
 * Substantial improvement: FEMA, 44 CFR 59.1 and 60.3.
 * Smoke and CO alarms on permitted alterations: 2021 IRC R314.2.2 and R315.2.2.
 */

const EXISTING = { existing: true };

export const BEFORE_WORK_SLUG = "before-work-starts";

export const BEFORE_WORK = sub(
  BEFORE_WORK_SLUG,
  "Before work starts",
  "In an existing house the risks come before the first new board: what is in the old materials, what is hidden in the walls, and how your family lives through the work.",
  [
    item(
      "record-existing",
      "Photograph the house before anything is torn out",
      "Once demolition starts, the old condition is gone. Dated photos settle arguments about what was damaged by the crew and what was already there, and they show where pipes and wires ran.",
      "Photos and a short video of every room in the work area, the rooms next to it, the floors on the path the crew walks, the driveway, and the outside walls near the work. Then photos of each open wall before anything new goes in.",
      "At least one photo of each wall, floor and ceiling in the work area, and of any existing crack or stain, taken before the crew arrives.",
      ["Walk the house with your phone the day before work starts; say the room names out loud in the video.", "Add the photos here with a room and wall so you can find them later."],
      ["The crew starts demolition before you could walk the house.", "Existing cracks or stains are blamed on you later and there is no photo."],
      ["Can we walk the work area together before demolition and agree on what is already damaged?"],
      { when: EXISTING },
    ),
    item(
      "lead-safe-firm",
      "Hire a lead-safe certified firm",
      "Houses built before 1978 may have lead paint. Sanding, cutting or demolishing it makes dust that harms children and pregnant women. A federal rule requires firms paid to do this work to be certified and to work lead-safe.",
      "The firm is EPA lead-safe certified (or certified by your state, where the state runs the program), a certified renovator directs the work, and you get the “Renovate Right” pamphlet before work starts. The work area is sealed with plastic, the HVAC in it is closed off, and the crew cleans with HEPA vacuums and checks the cleaning at the end.",
      "If painted surfaces will be disturbed in a pre-1978 house (more than 6 sq ft in a room inside, more than 20 sq ft outside, or any window replacement), the firm's certification and the lead-safe steps are required, not optional. Unknown age counts as pre-1978 until you check.",
      ["Ask for the firm's lead-safe certification number and look it up on the EPA's lead-safe firm locator.", "Look for plastic sheeting sealing the work area and covering the floor before any sanding or demolition."],
      ["Dry sanding or power planing of old paint, or an open work area with children in the house.", "The crew sweeps dust instead of using a HEPA vacuum."],
      ["Is your firm lead-safe certified, and who is the certified renovator on this job?"],
      { when: { lead: true } },
    ),
    item(
      "asbestos-test",
      "Test for asbestos before demolition",
      "Houses built before about 1980 can contain asbestos in popcorn ceilings, vinyl floor tiles and their glue, pipe and duct insulation, some joint compound and cement siding. It is safe left alone and dangerous once broken up.",
      "An accredited asbestos inspector samples every material that will be removed or cut, before demolition is scheduled. Anything that tests positive is removed by a licensed abatement contractor where your state requires one, and you keep the lab report.",
      "Nothing suspect is sanded, scraped or torn out until it has been tested. Many states and cities require a survey before a demolition or renovation permit; check yours.",
      ["Ask the builder which materials in the work area could contain asbestos, and whether they have been tested.", "Keep the lab results with your house records."],
      ["Old floor tiles or a textured ceiling are being scraped off with no test.", "“It's probably fine, they stopped using it years ago.”"],
      ["Which materials in the work area have been tested for asbestos, and who removes anything that tests positive?"],
      { when: { asbestos: true } },
    ),
    item(
      "protect-living-areas",
      "Protect the rooms you are still living in",
      "Construction dust travels through the whole house, mostly through the heating and cooling ducts. If you live there during the work, you need a plan for dust, water, power and a working kitchen and bathroom.",
      "Plastic dust walls with zip doors around the work area, the HVAC supply and return openings in it sealed (and the furnace filter changed often), floor protection on the crew's path, and a cleanup at the end of each day. A written plan for which days water or power will be off, and where you will cook and wash.",
      "A sealed dust barrier between the work and the rooms you use, return-air openings in the work area covered, and at least a day's notice before the water or power is shut off.",
      ["Walk the barrier at the end of the first day and look for dust on the far side.", "Check the HVAC return grilles in the work area are covered."],
      ["Dust is on surfaces in rooms far from the work after the first week.", "The furnace runs with the return open in the demolition area."],
      ["How will you keep dust out of the rooms we are living in, and how much notice will we get before water or power is off?"],
      { when: { occupied: true } },
    ),
    item(
      "hidden-conditions",
      "Agree now how surprises in the walls are handled",
      "Opening an old wall or floor often finds rot, termite damage, old wiring or plumbing that has to be fixed. How that is priced and approved decides whether the budget holds.",
      "The contract says that when hidden damage is found, work stops on that item, you are shown it with photos, and you get a written price before it is fixed. You keep a contingency for this; many owners set aside 10 to 20 percent of the renovation budget.",
      "No hidden-condition work is billed without a written change order you signed before the work was done.",
      ["Find the “unforeseen” or “concealed conditions” clause in your contract and read how it is priced.", "Write your contingency amount in the budget on the Selections or Changes page."],
      ["The contract lets the builder bill hidden work at “time and materials” with no approval.", "You are told about extra work only when the invoice arrives."],
      ["When you find something inside a wall, how will you show me and price it before you fix it?"],
      { when: EXISTING },
    ),
    item(
      "renovation-permit",
      "See the permit before demolition",
      "Renovation work on structure, wiring, plumbing, gas and heating needs a permit in almost every US city. Unpermitted work can fail a sale inspection, void insurance claims and have to be opened up later.",
      "The permit is issued before demolition, it describes the work you are paying for (not a smaller job), it is posted on site, and you have the list of inspections it requires.",
      "A permit for any structural, electrical, plumbing, gas or mechanical work, issued in the builder's name before that work starts.",
      ["Look the permit up on your city or county permit portal and read the scope of work on it.", "Write the required inspections into the Inspections page."],
      ["“We don't need a permit for this,” for work that moves walls, wires or pipes.", "The permit lists a smaller job than the one in your contract."],
      ["Can I see the permit, and which inspections does it require?"],
      { when: EXISTING },
    ),
    item(
      "substantial-improvement",
      "Check the flood-zone 50% rule",
      "If the house is in a FEMA high-risk flood zone and the work costs half or more of the building's market value, the whole house must be brought up to current flood rules, which can mean raising it. Damage repairs count too.",
      "You check the FEMA flood map for the address before the design is final. If the house is in a Special Flood Hazard Area, you ask the building department how they value the house and whether the project crosses 50 percent.",
      "Know your flood zone before you sign. In a high-risk zone, get the building department's answer on the 50 percent rule in writing before the plans are drawn.",
      ["Look up the address on FEMA's flood map service center.", "If the zone starts with A or V, call the floodplain manager at your city or county."],
      ["The project is split into smaller permits to stay under 50 percent.", "Nobody has checked the flood zone on a large renovation near water."],
      ["Is the house in a flood zone, and does this project count as a substantial improvement?"],
      { when: EXISTING },
    ),
  ],
  {
    optional: false,
    why: [
      "Lead, asbestos and hidden damage are found in the first days of demolition, not later.",
      "Agreeing how surprises are priced before work starts is what keeps a renovation on budget.",
    ],
    timeHint: "Before demolition. Most of this is done in a week or two of paperwork and one walk-through.",
  },
);

/** Checks placed into the standard stages, like local-checks. */
export const existingItems = [
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "form-the-foundation",
    item: item(
      "tie-to-existing-foundation",
      "Tie the new foundation to the existing one",
      "The addition's foundation meets the old one. Digging next to an old footing can undermine it, and the joint between them must either be tied together or left free to move, exactly as the engineer drew it.",
      "The new footing is at least as deep as the frost line and bears on undisturbed soil; the trench next to the house does not go below the old footing without the engineer's detail. The connection is built as drawn: steel dowels epoxied into the old foundation at the spacing shown, or an isolation joint where the plans call for one.",
      "No digging below the bottom of the existing footing beside the house without an engineered detail, and the connection between old and new matches the plans.",
      ["Look at the trench beside the house: the old footing should not be exposed underneath or left hanging.", "Photograph the dowels or the joint before concrete covers it."],
      ["Soil has caved out from under the existing footing.", "The plans show dowels and the crew poured without them."],
      ["How is the new foundation connected to the old one, and how deep is the new footing compared with the existing one?"],
      { when: { joins: true } },
    ),
  },
  {
    stage: "framing",
    sub: "build-the-floor",
    after: "check-subfloor",
    item: item(
      "match-floor-height",
      "Line up the new floor with the old one",
      "Where the addition meets the house, a step or a slope in the floor is a trip hazard and hard to fix after flooring goes down.",
      "The new subfloor is at the height the plans show, usually flush with the existing floor once both finished floors are in, checked with a long level across the opening.",
      "Any step between old and new floor is shown on the plans; a step that appears without being drawn is fixed before walls go up.",
      ["Lay a 6-foot level across the doorway between old and new and look for a gap or rock.", "Ask what finished flooring goes on each side and its thickness."],
      ["A step at the doorway that is not on the plans.", "The new floor is out of level by more than the flooring can hide."],
      ["Will the finished floors be flush at the opening, and what goes on each side?"],
      { when: { joins: true } },
    ),
  },
  {
    stage: "framing",
    sub: "headers-and-shear",
    after: "check-headers",
    item: item(
      "open-existing-wall",
      "Hold up the house while the old wall is opened",
      "Opening an existing wall for an addition, or removing a wall in a renovation, takes away support the house is using. Temporary supports and the right beam keep floors and the roof from sagging.",
      "Temporary shoring walls are in place before the wall comes out, the new beam or header is the size and type on the plans, and it bears on posts that carry the load down to the foundation.",
      "No load-bearing wall is removed without a beam sized by an engineer or the code tables, and temporary support during the work.",
      ["Look for temporary stud walls supporting the ceiling on both sides of the opening.", "Compare the beam's size and type with the plans before drywall."],
      ["New cracks in ceilings upstairs or doors that start to stick after the wall came out.", "The beam is resting on the subfloor with no post below it."],
      ["Is this wall load-bearing, and what beam and posts replace it?"],
      { when: { existing: true, scopeAny: ["walls", "basement", "whole"] } },
    ),
  },
  {
    stage: "framing",
    sub: "build-the-floor",
    after: "check-joists",
    item: item(
      "second-story-engineering",
      "Confirm the house can carry the new story",
      "A second story adds weight the existing walls and foundation were not designed for. An engineer has to check them, and often they need new beams, posts or footings.",
      "An engineer's letter or stamped plans say the existing foundation and framing can carry the new floor, or show what is added to make them carry it, and that work is done before the new floor goes on.",
      "No second story is framed until the plans show the existing structure was checked and any strengthening is built.",
      ["Ask for the engineer's report on the existing structure.", "Look for the new posts, beams or footings it calls for before the new floor is framed."],
      ["“The old house is plenty strong” with no engineer's review.", "Ceiling cracks or sticking doors downstairs as the new floor goes up."],
      ["Which engineer checked the existing house for the second story, and what had to be strengthened?"],
      { when: { additionType: ["second_story"] } },
    ),
  },
  {
    stage: "dry-in",
    sub: "flash",
    item: item(
      "flash-old-to-new",
      "Flash where the new roof and walls meet the old",
      "The line where an addition meets the house is the most common leak in additions. The new underlayment and wall wrap have to tuck under the old materials, not sit on top.",
      "Where the new roof meets an old wall, step flashing and counterflashing are installed behind the existing siding. Where roofs meet, the new underlayment runs under the old roofing. The new wall's weather barrier is lapped into the existing wall so water runs out, not in.",
      "Water-shedding laps at every joint between old and new: upper materials over lower, and flashing at every roof-to-wall line.",
      ["Look at the roof-to-wall line before siding covers it: you should see metal flashing pieces, not just caulk.", "Check the inside of the old wall at the joint after the first heavy rain."],
      ["The joint relies on caulk or roofing cement alone.", "The new roof surface is laid on top of the old shingles at the valley."],
      ["How is the joint between the new roof and the existing wall flashed, and can I see it before the siding goes back?"],
      { when: { joins: true } },
    ),
  },
  {
    stage: "mep-rough-in",
    sub: "electrical-rough",
    after: "box-layout",
    item: item(
      "old-wiring-and-panel",
      "Check the old wiring and the panel",
      "New kitchens, heat pumps and car chargers add load to an electrical service sized for an older house. Old wiring found in the walls may not be safe to extend.",
      "An electrician runs a load calculation for the new and existing loads and confirms the service and panel can carry them. Any knob-and-tube wiring, ungrounded two-prong circuits or aluminum branch wiring found in the work area is replaced or repaired by an approved method, not extended.",
      "New circuits are not added to a panel without room or capacity, and no new work is spliced onto knob-and-tube wiring.",
      ["Ask whether a load calculation was done and what size the service is.", "Look in opened walls for cloth-covered wire on porcelain knobs, or silver-colored aluminum wire."],
      ["New circuits are doubled onto existing breakers to make room.", "Knob-and-tube is extended into the new work."],
      ["Does the panel have the capacity for the new loads, and what old wiring did you find in the walls?"],
      { when: { existing: true, scopeAny: ["electrical", "kitchen", "bath", "hvac", "basement", "whole"] } },
    ),
  },
  {
    stage: "insulation-air-sealing",
    sub: "air-seal",
    item: item(
      "seal-old-to-new",
      "Seal the joint between the old house and the new",
      "Air leaks where the addition meets the house make one room cold, drafty or damp. That joint is easy to seal now and hard to reach later.",
      "The gaps between old and new framing, at the floor, walls and ceiling, are sealed with foam or caulk before insulation, and the insulation runs continuously across the joint.",
      "No open gap between old and new framing is left behind the insulation.",
      ["Look along the line where old and new framing meet before insulation goes in.", "Photograph it before drywall."],
      ["A visible gap of daylight or a draft at the joint.", "Insulation stops short of the existing wall."],
      ["How is the joint between the existing house and the addition air-sealed?"],
      { when: { joins: true } },
    ),
  },
  {
    stage: "drywall",
    sub: "finish",
    after: "tape-joints",
    item: item(
      "blend-old-and-new",
      "Blend new walls into the old",
      "Old plaster and drywall are often wavy and a different thickness from new board. A patch that is not feathered out shows as a ridge or a flat spot under paint.",
      "Where new board meets old, the thickness is matched (with shims or furring if needed), the joint is taped and feathered wide, and the texture matches the existing wall before primer.",
      "No visible ridge or step at the joint between old and new wall once primed, seen with a light held flat against the wall.",
      ["Hold a flashlight flat against the wall across the joint and look for a ridge.", "Check the texture matches before paint, not after."],
      ["A clear outline of the patch under the primer.", "Smooth new drywall next to textured old walls with no plan to match."],
      ["How will you match the wall thickness and texture where new meets old?"],
      { when: EXISTING },
    ),
  },
  {
    stage: "exterior-handover",
    sub: "inspections",
    after: "final-inspection",
    item: item(
      "update-alarms",
      "Bring smoke and CO alarms up to date",
      "When permitted work is done on an existing house, the residential code asks for smoke alarms, and carbon monoxide alarms where there is gas or an attached garage, to meet today's rules in the house.",
      "Interconnected smoke alarms in each bedroom, outside each sleeping area and on every level, and CO alarms outside sleeping areas where there are fuel-burning appliances or an attached garage, all tested at the final inspection.",
      "Working smoke alarms and CO alarms where today's code requires them before the final inspection; battery-powered alarms are allowed where the walls were not opened.",
      ["Press the test button on each alarm and listen for the others to sound if they are interconnected.", "Check there is an alarm in every bedroom."],
      ["Old alarms left in place past their 10-year date.", "No CO alarm in a house with a gas furnace or attached garage."],
      ["Which smoke and CO alarms were added or replaced, and are they interconnected?"],
      { when: EXISTING },
    ),
  },
];

/**
 * Checks that only make sense when new ground is dug or a new house is finished.
 * Merged into itemConditions in index.js.
 */
export const newWorkConditions = {
  "protect-trees": { newFoundation: true, build: ["new", "addition"] },
  "control-erosion": { newFoundation: true, build: ["new", "addition"] },
  "stake-the-house": { newFoundation: true, build: ["new", "addition"] },
  "check-excavation": { newFoundation: true, build: ["new", "addition"] },
  "flood-zone-check": { newFoundation: true, build: ["new", "addition"] },
  "check-footing-forms": { newFoundation: true, build: ["new", "addition"] },
  "place-footing-concrete": { newFoundation: true, build: ["new", "addition"] },
  "form-the-foundation": { newFoundation: true, build: ["new", "addition"] },
  "book-the-walk": { newFoundation: true, build: ["new", "addition"] },
  "certificate": { newHome: true },
  "final-grade": { build: ["new", "addition"] },
  "drainage-away": { build: ["new", "addition"] },
  "install-siding": { scopeAny: ["exterior", "windows", "whole"] },
  "finish-trim": { scopeAny: ["exterior", "windows", "whole"] },
};

/**
 * For owners buying a new home from a production (tract) builder: they do not hire the trades,
 * so their checks are about access, walkthroughs and the purchase agreement.
 * Placed at the top of the first stage, like BEFORE_WORK.
 */
export const BUYER_STEPS_SLUG = "buying-from-a-builder";

export const BUYER_STEPS = sub(
  BUYER_STEPS_SLUG,
  "Your walkthroughs and the purchase agreement",
  "A production builder runs the site and the schedule. Your power is in the purchase agreement and in three walkthroughs: before the slab or foundation, before drywall, and before closing.",
  [
    item(
      "agreement-inspection-access",
      "Get the right to bring your own inspector",
      "Many builder purchase agreements limit when you can visit the site. Without written access, you may not see the framing, wiring or plumbing before they are covered.",
      "The purchase agreement (or a signed addendum) lets you and a licensed home inspector visit at least before the foundation pour, before drywall, and before closing, with a set amount of notice.",
      "At least a pre-drywall and a final inspection by your own inspector, written into the agreement before you sign.",
      ["Find the site access clause in the purchase agreement.", "If it is missing, ask the sales office for an inspection addendum before you sign."],
      ["“Our city inspector already checks everything.”", "The agreement bans site visits without an escort and gives no inspection dates."],
      ["Can I bring my own inspector before drywall and before closing, and how much notice do you need?"],
      { when: { production: true } },
    ),
    item(
      "design-center-deadlines",
      "Lock design-center choices and prices in writing",
      "Upgrades chosen at the design center are added to the price, often with deposits you cannot get back. Deadlines are tied to the build schedule; late changes may be refused or cost more.",
      "Every upgrade is listed on a signed selections sheet with its price, the deposit, and the date each choice is final. Upgrades are shown as model names and colors, not “upgraded tile”.",
      "A signed, itemized list of upgrades and prices before construction starts, and no verbal-only promises.",
      ["Put each upgrade on the Selections page with its price.", "Ask which choices must be final before the foundation, framing and drywall."],
      ["Upgrade prices are only given as a monthly payment difference.", "A salesperson promises an item that is not on the signed sheet."],
      ["Which of my choices are final by which date, and are the upgrade deposits refundable?"],
      { when: { production: true } },
    ),
    item(
      "pre-drywall-walkthrough",
      "Book the pre-drywall walkthrough",
      "Before drywall is the last time anyone can see the framing, wiring, plumbing, ducts and insulation. Builders often hold a short walk; an independent inspector finds far more.",
      "You walk the house with the builder's site manager and your own inspector after the rough-in inspections and insulation, before drywall. Every issue goes on a written list the builder signs, and you photograph every wall.",
      "A walkthrough before drywall, with a written list of issues and the builder's answer to each before drywall is hung.",
      ["Ask the site manager for the date insulation is finished.", "Photograph every wall and ceiling; tag each photo with the room and wall here."],
      ["Drywall goes up before the walkthrough date you were given.", "Issues are “noted” verbally but never written down."],
      ["When is the pre-drywall walkthrough, and will you sign the list of items we find?"],
      { when: { production: true } },
    ),
    item(
      "final-walkthrough",
      "Do the final walkthrough before closing",
      "Once you close, the builder's attention moves to the next house. Items found before closing are fixed faster than warranty claims after.",
      "A walkthrough a few days before closing with your inspector and painter's tape: each item is marked, listed and signed by the builder with a date to fix it. You check the list again before you sign the closing papers.",
      "A signed punch list before closing. Do not accept “we'll get to it after closing” without a written date.",
      ["Use the warranty checklist on the Warranty page as a guide for the walk.", "Photograph each taped item."],
      ["The walkthrough is scheduled on closing day with no time to fix anything.", "The builder will not sign the list."],
      ["Which items on this list will be finished before closing, and which have a written date after?"],
      { when: { production: true } },
    ),
  ],
  {
    optional: false,
    why: [
      "On a production home you do not hire the trades, so the agreement and the walkthroughs are where you have leverage.",
      "Problems found before drywall and before closing are fixed far more readily than warranty claims later.",
    ],
    timeHint: "Agreement before you sign; walkthroughs before drywall and a few days before closing.",
  },
);
