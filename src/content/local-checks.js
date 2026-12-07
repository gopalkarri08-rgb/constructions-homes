import "server-only";
import { item } from "./define";

/**
 * Checks that only apply to some houses: by foundation type, climate zone, or a
 * hazard common in the owner's state (hurricane wind, termites, radon, expansive clay).
 * Each entry is placed into an existing step, after the item named in `after`.
 */

const SLAB = { foundation: ["slab"] };
const CRAWL = { foundation: ["crawlspace"] };
const BASEMENT = { foundation: ["basement"] };

export const localItems = [
  // ---------- Stage 1: site and foundation ----------
  {
    stage: "site-preparation-foundation",
    sub: "dig-to-the-plan",
    item: item(
      "read-soils-report",
      "Read the soils report for expansive clay",
      "Clay that swells when wet and shrinks when dry lifts and drops a slab or footing. Many lots in your state have it. A geotechnical (soils) report tells the engineer how to design for it.",
      "A soils report exists for this lot, the foundation plan names it, and the engineer's design (pier depth, slab thickness, moisture barrier) follows it.",
      "Do not let the foundation start without a soils report if the engineer or the city asked for one. A generic slab from another lot is not a design for yours.",
      ["Ask for the soils report and find the line that names the soil type and the plasticity index (PI).", "Check that the foundation plan refers to that report by its date or number."],
      ["There is no soils report and the builder says “we always pour it this way here.”", "The lot was filled or graded and nobody tested the fill."],
      ["Which soils report is this foundation designed to, and did the engineer see it?"],
      { when: { expansive: true } },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "pour-the-footings",
    after: "check-footing-forms",
    item: item(
      "footings-below-frost",
      "Set the footings below the frost line",
      "In cold climates the ground freezes and heaves. Footings must sit below the depth your local code sets for frost, or be insulated as a frost-protected shallow foundation that the plans show.",
      "Measure from finished grade to the bottom of the footing trench and compare it with the frost depth on the plans or the city's design table. The trench bottom is firm, undisturbed soil, not loose fill or frozen ground.",
      "The footing bottom is at least the local frost depth, or the plans show frost-protected insulation and it is installed as drawn. No concrete is poured onto frozen soil.",
      ["Ask the inspector or building department for the local frost depth, then measure the trench.", "Look for frost or snow in the trench on a cold morning before the pour."],
      ["Footings are shallower than the frost depth with no insulation detail on the plans.", "Concrete is being poured onto frozen ground or into a trench with ice in it."],
      ["What frost depth did the plans use, and how deep is this trench below final grade?"],
      { when: { minZone: 4 } },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "form-the-foundation",
    item: item(
      "slab-vapor-barrier",
      "Check the plastic sheet under the slab",
      "A slab sits on the ground. A plastic vapor retarder under it keeps ground moisture from wicking up into floors, which ruins wood floors and glue-down flooring later.",
      "A 10- or 15-mil vapor retarder rated to ASTM E1745 is laid over the gravel or sand base, seams lapped and taped, and every pipe that comes through is taped around.",
      "At least the 6-mil polyethylene the residential code asks for, lapped at least 6 inches, with no open tears when the concrete arrives.",
      ["Walk the slab area right before the pour and look for tears, untaped seams, and gaps at pipes.", "Photograph the sheet; it is buried for the life of the house."],
      ["The sheet is torn by the crew walking on it and nobody is patching.", "There is no sheet at all because “it's a garage slab” on living space."],
      ["What thickness of vapor retarder is going under the slab, and will the seams and pipe holes be taped?"],
      { when: SLAB },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "slab-vapor-barrier",
    item: item(
      "under-slab-plumbing-test",
      "Test the pipes that will be under the slab",
      "Drain and water lines under a slab are buried in concrete. A leak found later means breaking the floor. Plumbers fill or pressurize the lines and the inspector checks them before the pour.",
      "The under-slab drain lines are filled with water or air tested, the gauge or standpipe holds, and the plumbing inspector signs off before any concrete is placed.",
      "The pipes are tested and inspected before the pour. If your area has no inspector, the plumber shows you the test holding and you photograph the gauge.",
      ["Ask when the under-slab plumbing inspection is, and be there or ask for the signed card.", "Photograph every pipe stub with a tape measure from two walls so you can find them later."],
      ["The crew wants to pour before the plumbing test is signed.", "Water lines run under the slab with joints or fittings instead of continuous pipe."],
      ["Has the under-slab plumbing passed its test and inspection, and can I see the signed card?"],
      { when: SLAB },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "under-slab-plumbing-test",
    item: item(
      "slab-steel-or-cables",
      "Check the steel or the post-tension cables before the pour",
      "A slab is held together by rebar, or by steel cables (post-tension) that are pulled tight after the concrete cures. Both have to be in the right place before the pour; afterwards they are invisible.",
      "Rebar sits on plastic chairs at the height the plan shows, not on the dirt. Post-tension cables follow the engineer's layout and the stressing is done and recorded on the schedule the engineer set.",
      "Steel is lifted off the ground and matches the plan's size and spacing. A post-tension slab is stressed and the report is in your file before framing loads go on.",
      ["Look at a few spots: is the steel resting on chairs or lying in the dirt?", "For post-tension, ask for the stressing record with the date and elongations."],
      ["Rebar lies on the ground and is “pulled up” with a rake during the pour.", "Someone plans to cut or core a post-tension slab later without the engineer's layout. Cutting a live cable is dangerous."],
      ["Is this slab rebar or post-tension, and who signs the stressing record?"],
      { when: SLAB },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "slab-steel-or-cables",
    item: item(
      "slab-edge-insulation",
      "Insulate the slab edge where your climate needs it",
      "In your climate the energy code asks for rigid foam at the edge of a heated slab. Heat leaks out of an uninsulated slab edge all winter, and it cannot be added once the soil is back.",
      "Rigid foam of the R-value and depth on the energy forms runs around the slab edge, protected where it is above grade.",
      "Whatever the permit's energy forms show is installed before backfill. If the forms show none, ask why before the pour.",
      ["Compare the foam thickness and how deep it goes with the energy forms.", "Look for gaps at corners and at the garage line."],
      ["The foam is on the plans but not on site at pour day.", "Foam is cut short to save a sheet."],
      ["What slab-edge insulation does the energy form for this permit require, and where is it?"],
      { when: { foundation: ["slab"], minZone: 3 } },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "form-the-foundation",
    item: item(
      "crawl-ground-cover",
      "Cover the crawlspace floor and decide vented or sealed",
      "Bare soil in a crawlspace releases water vapor into the house. The code wants a plastic ground cover, and the plans should say whether the crawlspace is vented to outside or sealed and conditioned. The two are built differently.",
      "A ground cover of at least 6-mil polyethylene, lapped and run up the walls. A vented crawl has the vent area the plans show. A sealed crawl has insulated walls, a sealed cover, and air from the HVAC or a dehumidifier.",
      "The soil is covered before floor framing hides access. The design is one or the other, not a vented crawl with insulated walls.",
      ["Ask whether the crawlspace is vented or sealed and find it on the plans.", "Check the cover is lapped and has no wide gaps at piers."],
      ["The ground cover is skipped because the crawl will “dry out on its own.”", "Vents are being installed in a crawlspace the plans call sealed."],
      ["Is this crawlspace vented or sealed, and what keeps it dry?"],
      { when: CRAWL },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "damp-proof-foundation",
    item: item(
      "basement-drain-tile",
      "Check the drain pipe around the basement footing",
      "A perforated pipe beside the footing collects groundwater before it pushes through the basement wall. It drains to daylight or to a sump pit with a pump. Once the hole is backfilled you cannot see it again.",
      "Perforated pipe sits in washed gravel wrapped in filter fabric, slopes to its outlet, and ends in a sump pit with a lid or a daylight outlet you can find.",
      "A footing drain is in place where the code or the plans require it, and you know where it discharges before backfill.",
      ["Walk the outside of the footing before backfill and photograph the pipe on each side.", "Find the sump pit or the daylight end and look for gravel around the pipe."],
      ["The pipe is laid in bare dirt with no gravel or fabric.", "Nobody can tell you where the water from the pipe goes."],
      ["Where does the footing drain discharge, and is there a sump pump and a backup?"],
      { when: BASEMENT },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "basement-drain-tile",
    item: item(
      "termite-pretreat",
      "Get the termite treatment done before the slab or floor",
      "Termites are common in your state. The usual protection is a soil treatment applied just before the slab is poured, or a bait system installed around the house. Either way you should get a certificate.",
      "A licensed pest-control company treats the soil after the forms and fill are ready and before the concrete, or installs a bait system, and hands over a written certificate or warranty with the date and product.",
      "Some form of termite protection the local code accepts is in place before the slab or the floor framing hides the soil, and you have the paperwork.",
      ["Ask who the pest-control company is and when they are coming.", "Ask for the treatment certificate before the foundation draw."],
      ["The concrete truck is booked and the treatment has not been scheduled.", "The builder says the treatment was done but has no certificate."],
      ["Which termite protection is this house getting, and when do I get the certificate?"],
      { when: { termite: true } },
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "termite-pretreat",
    item: item(
      "radon-rough-in",
      "Ask for the radon pipe and gravel layer under the floor",
      "Radon is an invisible radioactive gas from the soil. It is common in your state. A passive radon system (gravel under the slab, a sealed plastic sheet, and a 3-inch pipe up through the roof) is cheap now and expensive to add later.",
      "Gas-permeable gravel under the slab, the sheet sealed, a 3-inch vent pipe from under the slab to above the roof, and an electrical box in the attic so a fan can be added if a test comes back high.",
      "At least ask whether your area requires radon-resistant construction. Test the finished house for radon before you move in either way.",
      ["Look for a 3-inch pipe stub coming up through the slab before the pour.", "Ask whether the pipe will be labelled “radon” where you can see it."],
      ["The slab is poured with no pipe stub and nobody discussed radon.", "The pipe is planned to end in the attic instead of above the roof."],
      ["Does this house get a passive radon system, and where will the vent pipe run?"],
      { when: { radon: true } },
    ),
  },

  // ---------- Stage 2: framing ----------
  {
    stage: "framing",
    sub: "set-the-roof",
    after: "check-trusses",
    item: item(
      "hurricane-straps",
      "Check the straps that tie the roof down",
      "In a hurricane, wind lifts roofs off houses. Metal straps or clips tie every truss or rafter to the wall, and the walls to the floor and foundation. Your area builds for high wind.",
      "A strap or clip of the model the plans name is on every truss at both ends, every nail hole the maker requires is filled, and the load path continues from wall to foundation.",
      "No truss is missing its connector, and the connectors are the ones on the plans, not substitutes with fewer nails.",
      ["Look up at several trusses from inside and count: one strap per truss end.", "Check that nail holes in the straps are filled, not one nail per strap."],
      ["Straps are bent over and nailed with one or two nails.", "The crew is using a different connector model than the plans with no engineer's approval."],
      ["What design wind speed is on the permit, and which connector is specified at each truss?"],
      { when: { wind: true } },
    ),
  },

  // ---------- Stage 3: dry-in ----------
  {
    stage: "dry-in",
    sub: "dry-in-roof",
    after: "install-underlayment",
    item: item(
      "sealed-roof-deck",
      "Seal the roof deck seams under the roofing",
      "When a hurricane strips shingles or tiles, the seams between roof sheathing panels are the next thing to leak. High-wind codes now ask for a sealed roof deck: tape over every seam, or a full self-adhered membrane, under the roofing.",
      "Every horizontal and vertical sheathing seam is covered with self-adhered tape or the whole deck has a peel-and-stick membrane, then the underlayment the roofing maker requires.",
      "The roof underlayment meets the high-wind method on the permit, and seams are not left bare under a single layer of felt.",
      ["Look at the roof before roofing starts: you should see tape on the seams or a sticky membrane over everything.", "Photograph it; it is covered within a day or two."],
      ["Felt is stapled straight over the deck with no seam tape in a hurricane zone.", "Large tears in the membrane are left for the roofer to “cover.”"],
      ["Which secondary water barrier method is this roof using, and what does the permit require?"],
      { when: { wind: true } },
    ),
  },
  {
    stage: "dry-in",
    sub: "openings",
    after: "set-windows",
    item: item(
      "impact-openings",
      "Check that windows and doors are rated for your wind zone",
      "In hurricane areas, glass that breaks lets wind into the house and the roof can blow off from inside. Windows, exterior doors and the garage door need to be impact-rated or protected by approved shutters, and rated for the wind pressure on your plans.",
      "Every window, door and garage door carries a label with an impact rating and a design pressure (DP) that meets the plan. In Florida each product has a Florida Product Approval or Miami-Dade NOA number that matches the permit.",
      "Every opening is either impact-rated or has approved shutters on site and fitted before the final inspection. Labels stay on until the inspector has seen them.",
      ["Read the sticker on a few windows: look for “impact” and the DP number, then compare with the window schedule.", "Check the garage door label too; it is often the weakest opening."],
      ["Labels are peeled off before the inspection.", "Shutters are “coming later” with no product approval in the file."],
      ["What design pressure and product approval numbers are on the window schedule, and do the units on site match?"],
      { when: { wind: true } },
    ),
  },
  // ---------- Hazards from the ZIP code ----------
  {
    stage: "site-preparation-foundation",
    sub: "dig-to-the-plan",
    after: "stake-the-house",
    item: item(
      "flood-zone-check",
      "Check the flood zone before you dig",
      "FEMA flood maps decide whether your lot is in a Special Flood Hazard Area. If it is, the lowest floor must sit above the flood level, the permit needs an elevation certificate, and your lender will require flood insurance.",
      "Look up the lot on FEMA's flood map before the foundation is designed. If it is in a flood zone, the foundation plan shows the base flood elevation and the floor height above it.",
      "You know the flood zone letter for your lot before the excavator arrives, and the plans match it.",
      ["Search your address on FEMA's Flood Map Service Center and note the zone (X, AE, VE...).", "If it starts with A or V, ask for the elevation certificate at the foundation stage."],
      ["Nobody has looked at the flood map.", "The lot is in an A or V zone and the plans do not show a floor elevation."],
      ["What flood zone is this lot in, and what floor elevation did the plans use?"],
    ),
  },
  {
    stage: "site-preparation-foundation",
    sub: "build-foundation",
    after: "radon-rough-in",
    item: item(
      "storm-safe-room",
      "Decide on a tornado safe room before the slab",
      "Tornadoes are common where you are building. A safe room or storm shelter has to be anchored into the foundation, so it is decided now, not after the slab is poured.",
      "If you want one, it is built to FEMA P-320 or ICC 500 and shown on the foundation plan, with its anchors cast into the slab.",
      "You have decided yes or no in writing before the pour. Adding a proper safe room later costs far more.",
      ["Ask the builder whether a safe room is in the contract and where it goes.", "If yes, check the anchor bolts are in the slab before it is poured."],
      ["A closet is called a safe room with no anchoring or rated door.", "The decision is put off until after the slab."],
      ["Is a safe room in my contract, and which standard is it built to?"],
      { when: { tornado: true } },
    ),
  },
  {
    stage: "framing",
    sub: "headers-and-shear",
    after: "check-shear",
    item: item(
      "seismic-anchorage",
      "Check the earthquake hardware",
      "Your area is in an earthquake design category that needs extra hardware: hold-downs at the ends of shear walls, larger washers on the anchor bolts, and straps tying floors together. They are hidden once the walls are covered.",
      "Every hold-down and strap on the structural plan is installed with the specified bolts and nails, and anchor bolts have the square plate washers the code requires.",
      "No hold-down shown on the plan is missing, and anchor bolts are not using small round washers.",
      ["Count the hold-downs at the ends of each shear wall and compare with the plan.", "Look at the anchor bolt washers: they should be square steel plates, not round washers."],
      ["Hold-downs are missing or only partly nailed.", "Anchor bolts use ordinary round washers."],
      ["What seismic design category is this house, and where are the hold-downs on the plan?"],
      { when: { seismic: true } },
    ),
  },
  {
    stage: "framing",
    sub: "set-the-roof",
    after: "check-bracing",
    item: item(
      "roof-snow-load",
      "Match the roof to your snow load",
      "Heavy snow is a structural load. The trusses or rafters must be designed for your area's ground snow load, which the building department publishes.",
      "The truss design sheet names a roof snow load that matches your local design value, and the trusses on site are the ones on that sheet.",
      "The snow load on the truss sheet is at least your local design value. Do not accept trusses designed for another area.",
      ["Find the snow load printed on the truss design sheet.", "Ask the building department for the ground snow load at your address."],
      ["The truss sheet is for a different job or shows no snow load.", "Trusses were swapped for a cheaper set without a new sheet."],
      ["What ground snow load did the truss designer use?"],
      { when: { minZone: 6 } },
    ),
  },
  {
    stage: "dry-in",
    sub: "dry-in-roof",
    after: "install-shingles",
    item: item(
      "ember-resistant",
      "Use an ember-resistant roof and vents",
      "FEMA rates wildfire risk in your county as high. Most homes lost in wildfires are lit by embers that land on the roof or blow through vents.",
      "A Class A fire-rated roof, vents with fine metal mesh or ember-resistant vents, enclosed eaves, and metal gutter guards.",
      "A Class A roof and vents with mesh no larger than 1/8 inch. Plastic vents and open eaves are not acceptable here.",
      ["Check the roofing product's fire rating (Class A).", "Look at the attic and soffit vents: fine metal mesh, not plastic."],
      ["Vents with large openings or plastic screens.", "Wood shake roofing."],
      ["Is the roof Class A, and are the vents ember-resistant?"],
      { when: { wildfire: true } },
    ),
  },
  {
    stage: "mep-rough-in",
    sub: "plumbing-rough",
    after: "pressure-test",
    item: item(
      "water-heater-straps",
      "Strap the water heater",
      "In earthquake areas a tank water heater must be strapped to the wall so it cannot tip, break its gas line, and start a fire or flood.",
      "Two straps around the tank, one in the upper third and one in the lower third, fastened into studs, with flexible gas and water connectors.",
      "Both straps are installed and fastened to framing, not just to drywall.",
      ["Look for two metal straps around the tank.", "Check the gas line has a flexible connector."],
      ["One strap, or straps screwed into drywall only.", "A rigid gas pipe straight into the heater."],
      ["Is the water heater strapped top and bottom into studs?"],
      { when: { seismic: true } },
    ),
  },
  {
    stage: "exterior-handover",
    sub: "site",
    after: "drainage-away",
    item: item(
      "defensible-space",
      "Clear the ground around the house for wildfire",
      "In high wildfire-risk areas the first few feet around the house decide whether embers find fuel. Mulch, wood fences and plants against the walls are the usual way houses catch.",
      "Gravel, pavers or bare soil in the first 5 ft around the house, no wood fence touching the house, and trees and shrubs thinned out to 30 ft and beyond.",
      "Nothing that burns within 5 ft of the walls, including mulch and wood piles.",
      ["Walk the perimeter: is there bark mulch or plants against the siding?", "Check where any wood fence meets the house."],
      ["Bark mulch right up to the foundation.", "A wood fence attached directly to the wall."],
      ["Does the landscape plan keep the first 5 ft around the house free of anything that burns?"],
      { when: { wildfire: true } },
    ),
  },
];

/** Existing items that only apply to some foundations. */
export const itemConditions = {
  "damp-proof-foundation": { foundation: ["crawlspace", "basement"] },
};

/** Step titles and settings that change with the house. */
export const stepPatches = {
  "site-preparation-foundation/build-foundation": {
    titles: { slab: "Build the slab", crawlspace: "Build the crawlspace", basement: "Build the basement" },
    overrides: [{ when: { build: ["renovation"] }, set: { title: "Repair and waterproof the foundation" } }],
  },
  "exterior-handover/inspections": {
    overrides: [{ when: { existing: true }, set: { title: "Pass the final inspection" } }],
  },
  "insulation-air-sealing/blower-door": {
    overrides: [
      {
        when: { newHome: true },
        set: {
          title: "Pass the blower-door test",
          summary: "Energy codes from the 2012 edition on require a blower-door test on new homes in most states. Confirm the limit on your permit.",
          optional: false,
        },
      },
    ],
  },
};
