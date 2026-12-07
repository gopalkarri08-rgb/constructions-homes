import "server-only";
import { IECC_2021_INSULATION } from "@/lib/build-profile";
import { STAGE_COST } from "./costs";

/**
 * The actual numbers for each check, so an owner can measure instead of "checking the plans".
 * Each row: { label, value, note }. value may be a function of the house profile (or null
 * when no house is saved); return null to hide the row.
 * Notes name the source: the 2021 IRC / IECC most states build to, a trade standard, or
 * "common practice" where no code sets a number. Plans and local amendments can require more.
 */

const n = (label, value, note) => ({ label, value, note });

function frostDepth(p) {
  if (p?.state === "Minnesota") return "42 in in southern Minnesota, 60 in in the north";
  const z = p?.zone;
  const byZone = {
    1: "12 in (frost is rare; 12 in is the code minimum)",
    2: "12 in (frost is rare; 12 in is the code minimum)",
    3: "12–18 in, typical",
    4: "18–30 in, typical",
    5: "30–42 in, typical",
    6: "42–60 in, typical",
    7: "48–72 in, typical",
    8: "60 in or more, typical",
  };
  if (z) return byZone[z];
  if (p?.zones?.length) return `${byZone[Math.min(...p.zones)].split(",")[0]} to ${byZone[Math.max(...p.zones)].split(",")[0]} across ${p.state}`;
  return "At least 12 in everywhere; 36–60 in in cold states";
}

function footingWidth(p) {
  const s = p?.stories;
  if (s === "1") return "12 in wide × 6 in thick (up to about 21 in wide with a basement on soft soil)";
  if (s === "3") return "12–23 in wide × 6 in thick (23 in on soft 1,500 psf soil)";
  if (s === "1.5" || s === "2") return "12–15 in wide × 6 in thick (15 in on soft 1,500 psf soil; more with a basement)";
  return "At least 12 in wide × 6 in thick; 15–23 in for 2–3 stories on soft soil";
}

function zoneRow(key) {
  return (p) => {
    const zones = p?.zone ? [p.zone] : p?.zones ?? [];
    if (!zones.length) return null;
    return zones.map((z) => (zones.length > 1 ? `Zone ${z}: ${IECC_2021_INSULATION[z][key]}` : IECC_2021_INSULATION[z][key])).join(" · ");
  };
}

function achLimit(p) {
  const zones = p?.zone ? [p.zone] : p?.zones ?? [];
  if (!zones.length) return "3 ACH50 or less (5 ACH50 in zones 1–2)";
  const warm = zones.every((z) => z <= 2);
  const mixed = !warm && zones.some((z) => z <= 2);
  if (warm) return "5 ACH50 or less";
  if (mixed) return "3 ACH50 or less (5 in zone 1–2 counties)";
  return "3 ACH50 or less";
}

const IRC = (section) => `2021 IRC ${section}`;

export const itemNumbers = {
  // ---------- Site and foundation ----------
  "protect-trees": [n("Protection fence around trees that stay", "At the drip line (the outer edge of the branches)", "Common practice; roots reach at least that far")],
  "control-erosion": [n("Silt fence", "Bottom edge buried about 6 in, on the downhill side", "Common practice; your permit may name more")],
  "stake-the-house": [
    n("Square check", "The two diagonals of the house match within about 1/2 in", "Common practice for layout"),
    n("Setbacks", "Measured from the property line to the closest wall or overhang, on at least two sides", "The numbers come from your zoning; they are printed on the site plan"),
  ],
  "check-excavation": [
    n("Footing bottom", "At least 12 in below undisturbed ground", IRC("R403.1.4")),
    n("Frost depth here", frostDepth, "Typical local frost depth; the building department publishes the exact number"),
    n("Standing water or mud at the bottom", "None when the concrete arrives", IRC("R403.1")),
  ],
  "check-footing-forms": [
    n("Footing size", footingWidth, IRC("R403.1.1, Table R403.1(1)")),
    n("Footing sticks out past the wall", "At least 2 in each side, and no more than the footing's thickness", IRC("R403.1.1")),
    n("Steel cover", "About 3 in of concrete between rebar and the soil", "ACI 318 for concrete cast against earth"),
  ],
  "place-footing-concrete": [
    n("Concrete strength", "2,500 psi minimum; 3,000 psi where exposed to freezing weather", IRC("R402.2, Table R402.2")),
    n("Water added at the truck", "None beyond what the ticket allows", "Extra water weakens the mix"),
  ],
  "read-soils-report": [
    n("Expansive soil", "Plasticity index (PI) of 15 or more", IRC("R403.1.8.1")),
    n("Soil strength assumed without a test", "1,500 psf (the weakest class)", IRC("R401.4.1")),
  ],
  "footings-below-frost": [n("Frost depth here", frostDepth, "Typical; the exact depth comes from your building department")],
  "form-the-foundation": [
    n("Anchor bolts", "1/2 in diameter, at least 7 in into the concrete", IRC("R403.1.6")),
    n("Bolt spacing", "No more than 6 ft apart, within 12 in of each end of every plate, at least 2 per plate", IRC("R403.1.6")),
    n("Wall above finished grade", "At least 6 in (4 in where brick veneer covers it)", IRC("R404.1.6")),
    n("Wood on concrete", "Pressure-treated sill plate", IRC("R317.1")),
  ],
  "slab-vapor-barrier": [
    n("Vapor retarder", "6-mil polyethylene minimum (10–15 mil is better)", IRC("R506.2.3")),
    n("Seam laps", "At least 6 in, taped", IRC("R506.2.3")),
    n("Base under the sheet", "4 in of clean gravel or sand", IRC("R506.2.2")),
  ],
  "under-slab-plumbing-test": [
    n("Drain test", "Filled with a 10 ft column of water, or 5 psi of air, holding for 15 minutes", IRC("P2503.5.1")),
  ],
  "slab-steel-or-cables": [
    n("Slab thickness", "At least 3-1/2 in", IRC("R506.1")),
    n("Rebar or mesh", "On chairs near the middle of the slab, not on the ground", "Common practice"),
  ],
  "slab-edge-insulation": [n("Slab edge foam", zoneRow("slab"), "2021 IECC Table R402.1.3")],
  "crawl-ground-cover": [
    n("Ground cover", "6-mil polyethylene, laps at least 6 in, run up the walls 6 in", IRC("R408.3")),
    n("Vent area (vented crawl)", "1 sq ft per 150 sq ft of crawl floor, a vent within 3 ft of each corner", IRC("R408.1, R408.2")),
    n("Access opening", "At least 18 × 24 in", IRC("R408.4")),
  ],
  "damp-proof-foundation": [n("Damp-proofing", "From the top of the footing up to finished grade", IRC("R406.1"))],
  "basement-drain-tile": [
    n("Gravel around the pipe", "At least 1 ft past the footing edge and 6 in above the footing top", IRC("R405.1")),
    n("Pipe", "4 in perforated pipe, holes facing down, wrapped or covered with filter fabric", "Common practice"),
  ],
  "termite-pretreat": [
    n("Wood clearance from soil", "Framing at least 8 in above exposed soil; siding at least 6 in", IRC("R317.1")),
  ],
  "radon-rough-in": [
    n("Gravel layer under the slab", "4 in of clean gravel", "2021 IRC Appendix F, AF103.2"),
    n("Vent pipe", "3 or 4 in pipe from under the slab to at least 12 in above the roof", "2021 IRC Appendix F"),
    n("Test result to act on", "4 pCi/L or higher: add a fan", "US EPA action level"),
  ],

  // ---------- Framing ----------
  "check-joists": [
    n("Joist bearing", "At least 1-1/2 in on wood or steel, 3 in on concrete or block", IRC("R502.6")),
    n("Notches", "No deeper than 1/6 of the joist, never in the middle third of the span", IRC("R502.8.1")),
    n("Holes", "No bigger than 1/3 of the joist depth, at least 2 in from the top and bottom edges", IRC("R502.8.1")),
  ],
  "check-subfloor": [
    n("Subfloor thickness", "19/32 in (5/8) for joists 16 in apart; 23/32 in (3/4) for 19.2–24 in", IRC("Table R503.2.1.1(1)")),
    n("Nails", "Every 6 in along panel edges, 12 in in the middle", IRC("Table R602.3(1)")),
    n("Gap between panels", "About 1/8 in", "APA panel instructions"),
  ],
  "check-studs": [
    n("Notch in a bearing stud", "No more than 25% of its width", IRC("R602.6")),
    n("Hole in a bearing stud", "No more than 40% of its width (60% if doubled), 5/8 in from the edge", IRC("R602.6")),
    n("Pipe or wire close to the face", "Steel plate where it is within 1-1/4 in of the stud edge", "2021 IRC P2603.2.1; NEC 300.4"),
  ],
  "check-spacing": [
    n("Stud spacing", (p) => (p?.stories && p.stories !== "1" ? "16 in on center for walls carrying a floor above; 24 in only under a roof" : "16 in on center, or 24 in for walls carrying only a roof"), IRC("Table R602.3(5)")),
    n("Top plate", "Doubled, with splices at least 24 in apart", IRC("R602.3.2")),
  ],
  "check-headers": [
    n("Cripple studs above and below openings", "Same spacing as the wall studs", IRC("R602.3")),
    n("Gap under a beam or point load", "None: it lands on full-height studs or a post down to the foundation", "Common practice"),
  ],
  "check-shear": [
    n("Braced wall panel length", "At least 48 in for wood structural panels", IRC("R602.10")),
    n("First panel on each wall line", "Within 10 ft of each end", IRC("R602.10.2.2")),
    n("Edge nails on bracing panels", "Every 6 in", IRC("Table R602.3(1)")),
  ],
  "check-trusses": [
    n("Cuts or notches in a truss", "None, unless the truss engineer approves in writing", IRC("R802.10.4")),
    n("Truss spacing", "Usually 24 in on center; match the truss layout sheet", "Common practice"),
  ],
  "hang-sheathing": [
    n("Wall sheathing", "7/16 in OSB or 15/32 in plywood is typical", IRC("R602.10.4")),
    n("Roof sheathing", "7/16 in for rafters or trusses 24 in apart, with clips between them", IRC("Table R503.2.1.1(1)")),
    n("Gap between panels", "About 1/8 in", "APA panel instructions"),
  ],
  "nail-schedule": [
    n("Sheathing nails", (p) => (p?.wind ? "8d nails every 6 in on edges and every 6 in in the field (high-wind)" : "8d nails every 6 in on edges, 12 in in the field"), IRC("Table R602.3(1)")),
    n("Nail heads", "Flush with the panel, not sunk through the face", "APA panel instructions"),
  ],
  "flood-zone-check": [
    n("Lowest floor in a flood zone (A or V)", "At or above the base flood elevation plus 1 ft", IRC("R322.2.1")),
    n("Elevation certificate", "Required for a house in an A or V zone", "FEMA / local floodplain rules"),
  ],
  "storm-safe-room": [
    n("Standard", "FEMA P-320 or ICC 500", "FEMA safe room guidance"),
    n("Space per person (tornado)", "At least 3 sq ft", "ICC 500 residential shelters"),
  ],
  "seismic-anchorage": [
    n("Seismic design category here", (p) => (p?.seismicSdc ? `${p.seismicSdc} (from USGS for your ZIP)` : "D or higher in much of your state"), "USGS design maps; IRC Table R301.2.2.1.1"),
    n("Anchor bolt washers", "Square plate washers at least 3 × 3 × 0.229 in", IRC("R602.11.1")),
    n("Anchor bolt spacing", "No more than 6 ft apart (4 ft for houses over 2 stories)", IRC("R403.1.6.1")),
  ],
  "roof-snow-load": [n("Snow loads the IRC tables cover", "Up to 70 psf ground snow; above that the roof needs engineering", IRC("R301.2.3"))],
  "ember-resistant": [
    n("Roof", "Class A fire rating", "IWUIC / California Building Code Chapter 7A"),
    n("Vent openings", "Metal mesh no larger than 1/8 in, or listed ember-resistant vents", "IWUIC / California Building Code Chapter 7A"),
  ],
  "water-heater-straps": [n("Straps", "Two: one in the upper third, one in the lower third of the tank", IRC("P2801.8"))],
  "defensible-space": [
    n("Ember-resistant zone", "0–5 ft from the house: nothing that burns", "NFPA Firewise / CAL FIRE Zone 0"),
    n("Lean, clean zone", "5–30 ft: spaced, trimmed plants", "NFPA Firewise"),
  ],
  "hurricane-straps": [n("Connectors", "One at every truss or rafter end, every nail hole filled", "Connector maker's instructions")],

  // ---------- Dry-in ----------
  "install-underlayment": [
    n("Lowest pitch for shingles", "2:12; between 2:12 and 4:12 needs two layers", IRC("R905.1.1, R905.2.2")),
    n("Laps", "2 in at horizontal seams, 4 in at end laps", IRC("R905.1.1")),
    n("Ice barrier (cold climates)", (p) => (p && p.coldest < 5 ? null : "From the eave to at least 24 in inside the exterior wall"), IRC("R905.1.2")),
  ],
  "install-shingles": [
    n("Nails per shingle", (p) => (p?.wind ? "6 (high-wind area)" : "At least 4, or 6 where the maker requires"), IRC("R905.2.6")),
    n("Nail length", "Through the deck, or at least 3/4 in into it", IRC("R905.2.5")),
    n("Drip edge", "At every eave and rake, lapped 2 in, extending 1/4 in below the sheathing", IRC("R905.2.8.5")),
  ],
  "install-wrb": [n("House wrap laps", "At least 2 in at horizontal seams, 6 in at vertical seams; upper over lower", IRC("R703.2"))],
  "tape-seams": [n("Open cuts when siding starts", "None", "Wrap maker's instructions")],
  "set-windows": [
    n("Bedroom escape window", "At least 5.7 sq ft open (5.0 on the ground floor), 20 in wide, 24 in high, sill no higher than 44 in", IRC("R310.2")),
    n("Safety glass", "Tempered within 24 in of a door edge when the bottom is under 60 in from the floor", IRC("R308.4.2")),
    n("Fall protection", "Windows with a sill under 24 in and 6 ft above the ground outside open no more than 4 in", IRC("R312.2")),
  ],
  "set-exterior-doors": [
    n("Main exit door", "At least 32 in clear and 78 in tall", IRC("R311.2")),
    n("Landing outside", "At least 36 in deep, no more than 1-1/2 in below the threshold", IRC("R311.3")),
    n("Door from the garage", "Solid wood or steel at least 1-3/8 in thick, or 20-minute rated", IRC("R302.5.1")),
  ],
  "flash-sills": [n("Head flashing", "House wrap laps over it by at least 2 in", IRC("R703.2, R703.4"))],
  "kickout-flashing": [n("Where it is required", "Every place a roof edge ends against a wall", IRC("R903.2.1"))],
  "sealed-roof-deck": [n("Seam tape", "At least 4 in wide self-adhered tape over every sheathing joint", "Florida Building Code, Residential R905.1.1")],
  "impact-openings": [n("Label check", "Impact rating and a design pressure (DP) at least the window schedule's", "Florida Building Code / product approval")],

  // ---------- Mechanical rough-ins ----------
  "layout-drains": [
    n("Drain slope", "1/4 in per foot for pipes 2-1/2 in and smaller; 1/8 in per foot for 3–6 in", IRC("P3005.3")),
    n("Toilet space", "At least 15 in from center to a side wall, 21 in clear in front", IRC("P2705.1")),
  ],
  "pressure-test": [
    n("Drain and vent test", "10 ft water column or 5 psi air, 15 minutes, no drop", IRC("P2503.5.1")),
    n("Water supply test", "At least the working pressure (often 80–100 psi), 15 minutes, no drop", IRC("P2503.7")),
  ],
  "box-layout": [
    n("Wall outlets", "No point along a wall more than 6 ft from an outlet; any wall 2 ft or wider gets one", "NEC 210.52(A)"),
    n("Kitchen counter outlets", "No point more than 24 in from an outlet (about every 4 ft)", "NEC 210.52(C)"),
    n("Smoke alarms", "In each bedroom, outside each sleeping area, and on every level", IRC("R314.3")),
    n("Carbon monoxide alarms", "Outside bedrooms when there is gas, a fireplace, or an attached garage", IRC("R315")),
  ],
  "wire-size": [
    n("Wire for each breaker", "14 gauge on 15 A, 12 gauge on 20 A, 10 gauge on 30 A", "NEC 240.4(D)"),
    n("Dedicated 20 A circuits", "Two for kitchen counters, one for bathrooms, one for laundry", "NEC 210.11(C)"),
    n("GFCI protection", "Kitchen counters, bathrooms, garage, outdoors, basement, laundry", "NEC 210.8"),
  ],
  "duct-layout": [
    n("Duct leakage", "4 cfm or less per 100 sq ft of floor at 25 Pa", "2021 IECC R403.3.5"),
    n("Attic duct insulation", "R-8 (R-6 for ducts under 3 in)", "2021 IECC R403.3.3"),
    n("Bath fan", "At least 50 cfm, ducted outdoors", IRC("M1505.4.4, M1501.1")),
    n("Dryer duct", "No longer than 35 ft, less 5 ft per 90° bend", IRC("M1502.4.5.1")),
  ],
  "returns": [
    n("Equipment size", "Set by a Manual J load calculation, not by square-foot rules", IRC("M1401.3")),
    n("Bedroom with door shut", "3 Pa or less pressure difference to the hall", "ENERGY STAR / ACCA guideline"),
  ],
  "hold-the-draw": [n("Retainage", "5–10% of each payment held until final", "Common contract practice")],

  // ---------- Insulation ----------
  "seal-penetrations": [
    n("Fireblocking", "At ceiling and floor levels, and every 10 ft in tall walls", IRC("R302.11")),
    n("Attic hatch", "Insulated to the ceiling level and weatherstripped", "2021 IECC R402.2.4"),
  ],
  "seal-rim": [n("Rim joist insulation", zoneRow("wall"), "2021 IECC Table R402.4.1.1; same as the walls")],
  "install-cavity": [
    n("Gaps or compressed batts", "None", "2021 IECC Table R402.4.1.1"),
    n("Attic depth markers", "One per 300 sq ft, facing the hatch", "2021 IECC R303.1.1.1"),
  ],
  "check-r-value": [
    n("Attic", zoneRow("ceiling"), "2021 IECC Table R402.1.3"),
    n("Walls", zoneRow("wall"), "2021 IECC Table R402.1.3"),
  ],
  "schedule-blower": [n("Leakage limit", achLimit, "2021 IECC R402.4.1.2–R402.4.1.3")],

  // ---------- Drywall ----------
  "hang-board": [
    n("Screws", "Every 12 in on ceilings, 16 in on walls", IRC("Table R702.3.5")),
    n("Nails (if used)", "Every 7 in on ceilings, 8 in on walls", IRC("Table R702.3.5")),
    n("Screw heads", "Just below the surface, paper not broken", "Gypsum Association GA-216"),
  ],
  "use-type-x": [
    n("Wall between garage and house", "At least 1/2 in gypsum on the garage side", IRC("R302.6")),
    n("Garage ceiling under rooms", "5/8 in Type X", IRC("R302.6")),
    n("Ceilings with framing 24 in apart", "5/8 in, or 1/2 in sag-resistant", IRC("Table R702.3.5")),
    n("Behind shower tile", "Cement, fiber-cement or glass-mat board, not paper-faced drywall", IRC("R702.4.2")),
  ],
  "tape-joints": [n("Level 4 finish", "Tape plus two coats on joints; three coats on screw heads", "Gypsum Association GA-214")],
  "choose-level": [n("Which level", "Level 4 for flat or eggshell paint; Level 5 (a skim coat) for gloss paint or strong side light", "Gypsum Association GA-214")],
  "prime-before-paint": [n("Coats", "1 primer coat, then 2 finish coats", "Paint maker's instructions; common practice")],

  // ---------- Interior finishes ----------
  "set-cabinets": [
    n("Level", "Within 1/8 in across a run", "Common practice"),
    n("Countertop height", "36 in is standard", "Common practice"),
  ],
  "acclimate-floors": [
    n("Wood moisture vs subfloor", "Within 4% for strips under 3 in wide; within 2% for wider planks", "NWFA installation guidelines"),
    n("Subfloor moisture", "12% or less", "NWFA installation guidelines"),
    n("House conditions", "HVAC on, 60–80°F, 30–50% humidity", "NWFA installation guidelines"),
  ],
  "lay-floors": [
    n("Floor flatness", "Within 3/16 in over 10 ft for wood and vinyl plank", "NWFA and flooring makers"),
    n("Large tile (15 in and up)", "Within 1/8 in over 10 ft", "ANSI A108.02"),
    n("Expansion gap at walls", "About 3/4 in for solid wood, or the maker's number", "Flooring maker's instructions"),
  ],
  "set-plumbing-fixtures": [
    n("Shower and tub water", "120°F maximum at the valve", IRC("P2708.4, P2713.3")),
    n("Shower size", "At least 30 × 30 in inside", IRC("P2708.1")),
  ],
  "set-appliances": [
    n("Gas shutoff", "Within 6 ft of the appliance, in the same room", IRC("G2420.5.1")),
    n("Dryer duct", "35 ft maximum, less 5 ft per bend", IRC("M1502.4.5.1")),
  ],

  // ---------- Exterior and handover ----------
  "install-siding": [
    n("Siding above soil", "At least 6 in", IRC("R317.1")),
    n("Siding above a roof", "1–2 in", "Siding maker's instructions"),
  ],
  "final-grade": [
    n("Ground slope", "At least 6 in of fall in the first 10 ft from the house", IRC("R401.3")),
    n("Paved surfaces near the house", "At least 2% (1/4 in per foot) away from the house", IRC("R401.3")),
  ],
  "drainage-away": [n("Downspouts", "Discharge 4–6 ft from the foundation or into a drain", "Common practice")],
  "final-inspection": [
    n("Smoke alarms", "Each bedroom, outside sleeping areas, every level, interconnected", IRC("R314")),
    n("Stairs and guards", "Risers 7-3/4 in max, treads 10 in min, guards 36 in high where the drop is over 30 in", IRC("R311.7, R312.1")),
  ],
  "punch-list": [n("Money held for the punch list", "5–10% until every item is closed", "Common contract practice")],
  "collect-warranties": [n("Typical builder warranty", "1 year workmanship, 2 years systems, 10 years structure", "Common US builder warranty; read yours")],
};

/** A short "key numbers" list for each stage overview. */
export const stageNumbers = {
  "site-preparation-foundation": [
    n("Footing depth", "At least 12 in below undisturbed soil, and below the frost line", IRC("R403.1.4")),
    n("Frost depth here", frostDepth, "Typical; the building department has the exact number"),
    n("Footing size", footingWidth, IRC("Table R403.1(1)")),
    n("Concrete", "2,500 psi minimum (3,000 psi exposed to freezing)", IRC("Table R402.2")),
    n("Anchor bolts", "1/2 in, 7 in deep, no more than 6 ft apart", IRC("R403.1.6")),
  ],
  framing: [
    n("Stud spacing", "16 in on center under floors; 24 in only under a roof", IRC("Table R602.3(5)")),
    n("Holes and notches", "Studs: hole 40%, notch 25%. Joists: hole 1/3, notch 1/6, none mid-span", IRC("R502.8, R602.6")),
    n("Sheathing nails", "Every 6 in on edges, 12 in in the field", IRC("Table R602.3(1)")),
    n("Stairs", "Risers 7-3/4 in max, treads 10 in min, headroom 6 ft 8 in, handrail 34–38 in high", IRC("R311.7")),
  ],
  "dry-in": [
    n("Underlayment", "2 in laps; two layers below a 4:12 pitch", IRC("R905.1.1")),
    n("Shingle nails", (p) => (p?.wind ? "6 per shingle" : "4 per shingle minimum"), IRC("R905.2.6")),
    n("House wrap", "2 in horizontal laps, 6 in vertical laps", IRC("R703.2")),
    n("Bedroom escape window", "5.7 sq ft open, sill 44 in max", IRC("R310.2")),
  ],
  "mep-rough-in": [
    n("Drain slope", "1/4 in per foot (1/8 in for 3 in pipe and larger)", IRC("P3005.3")),
    n("Drain test", "10 ft of water or 5 psi, 15 minutes", IRC("P2503.5.1")),
    n("Wall outlets", "No point more than 6 ft from one", "NEC 210.52"),
    n("Duct leakage", "4 cfm per 100 sq ft or less", "2021 IECC R403.3.5"),
  ],
  "insulation-air-sealing": [
    n("Attic", zoneRow("ceiling"), "2021 IECC Table R402.1.3"),
    n("Walls", zoneRow("wall"), "2021 IECC Table R402.1.3"),
    n("Blower-door limit", achLimit, "2021 IECC R402.4.1"),
  ],
  drywall: [
    n("Screw spacing", "12 in on ceilings, 16 in on walls", IRC("Table R702.3.5")),
    n("Garage", "1/2 in on shared walls; 5/8 in Type X ceiling under rooms", IRC("R302.6")),
    n("Finish", "Level 4 for flat paint, Level 5 for gloss", "GA-214"),
  ],
  "interior-finishes": [
    n("Wood flooring moisture", "Within 2–4% of the subfloor", "NWFA"),
    n("Floor flatness", "3/16 in over 10 ft", "NWFA / flooring makers"),
    n("Hot water at showers", "120°F maximum", IRC("P2708.4")),
  ],
  "exterior-handover": [
    n("Grade", "6 in of fall in the first 10 ft", IRC("R401.3")),
    n("Siding above soil", "6 in minimum", IRC("R317.1")),
    n("Held back for the punch list", "5–10%", "Common contract practice"),
  ],
};

/** Cost share and time rows, added to every stage's key numbers. */
function costRows(slug) {
  const cost = STAGE_COST[slug];
  if (!cost) return [];
  const usd = (value) => `$${Math.round(value / 1000).toLocaleString("en-US")}k`;
  return [
    n(
      "Share of the build cost",
      (p) =>
        p?.build === "renovation"
          ? null
          : p?.budgetUsd && p?.build === "new"
          ? `About ${cost.share}% of construction cost, roughly ${usd((p.budgetUsd * cost.share) / 100)} of a ${usd(p.budgetUsd)} build budget`
          : `About ${cost.share}% of construction cost`,
      "NAHB Cost of Constructing a Home 2024 (national average). A draw for this stage should not be much larger.",
    ),
    n("Typical time on site", `${cost.weeks} weeks`, "NAHB builder survey, 2026; custom homes often run longer"),
  ];
}

for (const slug of Object.keys(STAGE_COST)) {
  stageNumbers[slug] = [...(stageNumbers[slug] ?? []), ...costRows(slug)];
}

/** Resolve function values for this house and drop rows that do not apply. */
export function resolveNumbers(rows, profile) {
  return (rows ?? [])
    .map((row) => ({ ...row, value: typeof row.value === "function" ? row.value(profile) : row.value }))
    .filter((row) => row.value);
}
