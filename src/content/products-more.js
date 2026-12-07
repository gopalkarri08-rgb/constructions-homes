import "server-only";

/**
 * Additions to the product options: more categories, and for every category the spec to
 * write into the contract, an installed price range per level (only where a public cost
 * guide publishes one), and notes that apply to some houses (wind, cold, wildfire, hail).
 *
 * No commissions: brands are examples at a level, listed in no paid order.
 * Prices are national installed ranges from the cost guide named in `source`; local prices
 * vary, and new construction can differ from the replacement jobs many guides survey.
 */

function brand(tier, name, grade, standard, warranty, features) {
  return { tier, name, grade, standard, warranty, features };
}

/** New categories, in the same shape as products.js. */
export const moreCategories = [
  {
    id: "hvac",
    title: "Heating and cooling system",
    buy: "Equipment sized by a Manual J load calculation, with the efficiency (SEER2, HSPF2, AFUE) written in the contract.",
    standard: "Federal minimum efficiency for new equipment; ducts sized by Manual D and tested for leakage.",
    brands: [
      brand("economy", "Single-stage system near the federal minimum", "About 13.4–14.3 SEER2", "Manual J sizing and the model numbers on the proposal", "Parts warranties are usually 10 years if registered; labor is the installer's.", ["Lowest first cost.", "Louder and less even; poorer humidity control in hot-humid climates."]),
      brand("standard", "Two-stage system (Carrier, Trane, Lennox, Rheem mid lines)", "About 15–17 SEER2", "Matched outdoor unit, coil and furnace or air handler (AHRI-rated match)", "Registered parts warranties of 10 years are common; ask what labor warranty comes with it.", ["Quieter, more even temperatures.", "Only delivers its rating as an AHRI-matched system."]),
      brand("premium", "Variable-speed heat pump or communicating system", "About 18 SEER2 and up", "Manufacturer's matched system and thermostat", "Longer premium warranties often require a certified dealer and registration.", ["Best comfort and humidity control, lowest running cost.", "Highest first cost; needs a contractor experienced with that line."]),
    ],
  },
  {
    id: "water_heater",
    title: "Water heater",
    buy: "The type, fuel and capacity (gallons, or gallons per minute for tankless) on the plumbing plan.",
    standard: "Federal efficiency rating (UEF) on the yellow EnergyGuide label; T&P relief valve piped to a safe outlet.",
    brands: [
      brand("economy", "Standard tank, gas or electric (A. O. Smith, Rheem, Bradford White)", "40–50 gallon, standard UEF", "Model number and UEF on the label", "Tank warranties of 6 years are typical at this level.", ["Lowest first cost and simple to replace.", "Standby heat loss; electric resistance tanks cost the most to run."]),
      brand("standard", "Tankless gas (Rinnai, Navien, Noritz)", "Rated gallons per minute for your fixtures", "Venting and gas-line size per the maker", "Heat-exchanger warranties are often 10–15 years with yearly maintenance.", ["Endless hot water, small footprint.", "Needs a larger gas line and descaling in hard water."]),
      brand("premium", "Heat pump (hybrid) water heater", "UEF around 3 or higher", "Room size and air clearance the maker requires", "Often 10-year warranties; may qualify for federal tax credits.", ["Lowest running cost for electric homes.", "Needs space, cools the room it is in, and is slower to recover."]),
    ],
  },
  {
    id: "countertops",
    title: "Countertops",
    buy: "The material, color, edge and thickness on the selection sheet, templated after the cabinets are set.",
    standard: "Templated in the field; seams placed on the shop drawing you approve.",
    brands: [
      brand("economy", "Laminate (Formica, Wilsonart)", "High-pressure laminate on particleboard", "Edge profile and backsplash on the selection", "Warranties cover delamination, not burns or cuts.", ["Lowest cost and many patterns.", "Not heat- or cut-resistant; seams can swell near sinks."]),
      brand("standard", "Granite or quartz, mid-level slab", "3 cm slab, eased edge", "Slab picked or approved by you; seam locations drawn", "Quartz makers offer long limited warranties; granite depends on the fabricator.", ["The usual custom-home counter.", "Slab level, edge and cutouts change the price; confirm what the allowance includes."]),
      brand("premium", "Premium quartz, quartzite or marble (Caesarstone, Cambria, Silestone premium lines)", "3 cm, upgraded edge or mitered apron", "Shop drawing with seams and veining direction", "Read care terms: marble etches; quartz can be damaged by heat.", ["The look and the slab are the point.", "Large price spread by slab; lead times are longer."]),
    ],
  },
  {
    id: "appliances",
    title: "Kitchen appliances",
    buy: "The model numbers on the appliance schedule, with the cabinet openings and power or gas each needs.",
    standard: "Cutout dimensions from the maker's install sheet; dishwasher and range anti-tip fastening.",
    brands: [
      brand("economy", "Basic package (Whirlpool, Frigidaire, GE)", "Freestanding range, top-freezer or French-door fridge", "Model numbers on the schedule", "One-year manufacturer warranty is standard.", ["Lowest cost, easy to replace.", "Fewer features; check the opening sizes before cabinets are ordered."]),
      brand("standard", "Mid-range package (Bosch, KitchenAid, GE Profile, Café)", "Slide-in range, quieter dishwasher", "Install sheets for each model before cabinet release", "One-year standard; extended plans are optional purchases.", ["Better finishes and quieter dishwashers.", "Panel-ready or counter-depth models change cabinet sizes."]),
      brand("premium", "Luxury package (Thermador, Sub-Zero, Wolf, Miele)", "Built-in refrigeration, pro-style range", "Dedicated circuits, gas sizing and hood make-up air per the maker", "Longer sealed-system warranties on built-in refrigeration.", ["Built-in look and pro cooking.", "Needs early planning: make-up air for big hoods, heavy-duty circuits."]),
    ],
  },
  {
    id: "garage_door",
    title: "Garage door",
    buy: "The size, construction (layers), insulation and wind rating on the door schedule, with the opener.",
    standard: "Wind-load rating where your permit requires it; listed safety reversing on the opener.",
    brands: [
      brand("economy", "Single-layer steel (Clopay, Amarr, Wayne Dalton basic lines)", "No insulation", "Model and size on the schedule", "Short finish warranties at this level.", ["Lowest cost.", "Dents easily, noisy, no insulation for an attached garage."]),
      brand("standard", "Insulated 3-layer steel", "Polyurethane or polystyrene core, stated R-value", "R-value and wind rating on the label", "Longer panel and finish warranties than single-layer doors.", ["Quieter, stiffer and warmer.", "Still needs weather seals and a wind rating where required."]),
      brand("premium", "Wood or carriage-style composite", "Stained wood or composite overlay on steel", "Finish schedule and wind rating", "Wood finish warranties depend on refinishing.", ["Strong curb appeal.", "Wood needs refinishing; heavier doors need stronger openers."]),
    ],
  },
  {
    id: "interior_doors",
    title: "Interior doors",
    buy: "The core type, style and hardware finish on the door schedule.",
    standard: "Bedroom and bath doors with privacy hardware; the garage-to-house door is a separate, fire-rated item.",
    brands: [
      brand("economy", "Hollow-core molded doors (Masonite, JELD-WEN)", "Hollow core, primed", "Style and size on the schedule", "Basic warranties against defects.", ["Lowest cost.", "Hollow sound and easy to dent."]),
      brand("standard", "Solid-core molded doors", "Engineered solid core, primed", "Core type written in the schedule", "Similar warranties; heavier hinges recommended.", ["Quieter and feel more solid.", "Heavier; check hinge size."]),
      brand("premium", "Solid wood or custom doors (TruStile, Simpson)", "Stile-and-rail wood or MDF", "Species or material and finish", "Wood can move with humidity; finish all six sides.", ["Best look and feel.", "Highest cost and longest lead time."]),
    ],
  },
  {
    id: "paint",
    title: "Interior paint",
    buy: "The brand, product line, sheen and colors per room on the paint schedule, over a primer.",
    standard: "One primer coat on new drywall, then two finish coats.",
    brands: [
      brand("economy", "Contractor-grade paint", "Flat walls, a stated sheen elsewhere", "Product line named on the schedule", "Little more than the can's warranty.", ["Lowest cost and easy touch-ups.", "Marks easily; scrubbing removes paint."]),
      brand("standard", "Mid-line paint (Sherwin-Williams, Benjamin Moore, Behr upper lines)", "Eggshell walls, semi-gloss trim", "Product line and sheen per room", "Manufacturer finish warranties on the product line.", ["Washable and covers better.", "Sheen choice matters more than brand on new drywall."]),
      brand("premium", "Premium lines with Level 5 walls where light is strong", "Premium paint, low-VOC", "Rooms named for Level 5 finish", "The finish quality is the painter's workmanship.", ["Best coverage and durability.", "Shows flaws if the drywall is not Level 5."]),
    ],
  },
];

/** Contract wording per level, price per level, and the source of the prices, by category id. */
export const extras = {
  windows: {
    spec: {
      economy: "Vinyl windows, series named on the schedule, NFRC-labeled U-factor and SHGC meeting the energy code for this climate zone.",
      standard: "Fiberglass or composite windows, series named, NFRC U-factor and SHGC listed per window, with a design pressure (DP) rating on each unit.",
      premium: "Fiberglass or aluminum-clad wood windows, series named, NFRC U-factor and SHGC listed, DP rating, and the finish warranty in writing.",
    },
    price: { economy: "$350–$800", standard: "$400–$1,500", premium: "$600–$2,000" },
    unit: "per window, installed",
    source: { label: "Fixr, window replacement cost by material (Jan 2026)", url: "https://www.fixr.com/costs/window-replacement" },
  },
  roofing: {
    spec: {
      economy: "Asphalt shingles from a named line with a stated wind rating, installed per the maker's sheet with drip edge and ice barrier where required.",
      standard: "Architectural shingles from one maker's full system (underlayment, starter, ridge), with the system warranty registered in the owner's name.",
      premium: "Standing-seam metal roof, stated gauge and finish (Kynar or equal), with the maker's details at eaves, valleys and roof-to-wall joints.",
    },
    price: { economy: "about $5 average", standard: "about $7 average", premium: "$9–$30" },
    unit: "per sq ft of roof, installed",
    source: { label: "This Old House, shingle and metal roof cost guides (2026)", url: "https://www.thisoldhouse.com/roofing/metal-vs-asphalt-roof" },
  },
  siding: {
    spec: {
      economy: "Vinyl siding of a stated thickness and profile, with the maker's clearances, over an intact weather barrier.",
      standard: "Fiber-cement siding (James Hardie or equal), factory primed or finished, installed per the maker's sheet with its clearances.",
      premium: "Wood or engineered-wood siding (or masonry veneer), back-primed, with the finish system and maintenance schedule in writing.",
    },
    price: { economy: "$3–$12", standard: "$5–$14", premium: "$6–$11 engineered wood; $12–$25 brick veneer" },
    unit: "per sq ft of wall, installed",
    source: { label: "Angi and Modernize siding cost guides (2026)", url: "https://www.angi.com/articles/fiber-cement-siding-vs-vinyl-siding.htm" },
  },
  flooring: {
    spec: {
      economy: "Luxury vinyl plank with a stated wear layer (12 mil or more for living areas), installed per the maker's flatness and underlayment notes.",
      standard: "Engineered hardwood with a stated wear-layer thickness and factory finish, installed after the house is conditioned.",
      premium: "Solid hardwood, species and grade named, site-finished with a named finish system, installed at the moisture limits in the checklist.",
    },
    price: { economy: "$4–$11", standard: "$7–$20", premium: "$11–$25" },
    unit: "per sq ft, installed",
    source: { label: "HomeGuide, flooring installation cost (2026)", url: "https://homeguide.com/costs/flooring-installation-cost" },
  },
  cabinets: {
    spec: {
      economy: "Stock cabinets, maker and door style named, layout signed with appliance openings and fillers.",
      standard: "Semi-custom cabinets, maker, construction (plywood or particleboard boxes), door style and finish named, with soft-close hardware.",
      premium: "Custom cabinets from a named shop, built to field measurements, shop drawings signed, finish and hardware named.",
    },
    price: { economy: "$100–$400", standard: "$150–$700", premium: "$500–$1,200" },
    unit: "per linear foot, installed",
    source: { label: "HomeGuide, kitchen and custom cabinet cost (2026)", url: "https://homeguide.com/costs/custom-cabinets-cost" },
  },
  countertops: {
    spec: {
      economy: "Laminate countertops, maker and pattern named, with edge profile and backsplash stated.",
      standard: "3 cm granite or quartz, slab and color approved by the owner, eased edge, seam locations on the shop drawing.",
      premium: "3 cm premium quartz, quartzite or marble, slab chosen by the owner, edge detail and seams on the shop drawing.",
    },
    price: { economy: "$20–$80", standard: "$50–$150", premium: "$65–$200" },
    unit: "per sq ft, installed",
    source: { label: "HomeGuide, countertop installation cost (2026)", url: "https://homeguide.com/costs/countertop-installation-and-replacement-costs" },
  },
  insulation: {
    spec: {
      economy: "Fiberglass batts at the R-values for this climate zone, fitted without gaps or compression, Grade I installation.",
      standard: "Blown fiberglass or cellulose in the attic to the marked depth for the R-value, batts or blown in walls, with air sealing first.",
      premium: "Spray foam, open- or closed-cell named, at the thickness for the R-value, with the ignition barrier the maker requires.",
    },
    price: { economy: "$0.80–$2.60 per sq ft", standard: "$0.60–$2.30 per sq ft", premium: "$1–$1.50 per board foot (closed-cell)" },
    unit: "installed",
    source: { label: "HomeGuide and Angi insulation cost guides (2026)", url: "https://homeguide.com/costs/insulation-cost" },
  },
  plumbing: {
    spec: {
      economy: "Fixtures by model number on the selection sheet; valves and trim from the same series.",
      standard: "Delta, Moen or Kohler mid-line faucets and valves, model numbers named, pressure-balance shower valves limited to 120°F.",
      premium: "Premium series faucets and thermostatic shower valves, finish named, valve and trim from the same series.",
    },
    price: { economy: "about $90–$160", standard: "$160–$365", premium: "$365–$800 and up" },
    unit: "per kitchen faucet, installed",
    source: { label: "HomeAdvisor / Angi kitchen faucet cost data", url: "https://match.angi.com/cost/plumbing/install-a-faucet" },
  },
  hvac: {
    spec: {
      economy: "System sized by Manual J, AHRI-matched equipment at 13.4–14.3 SEER2 or better, model numbers on the proposal.",
      standard: "Two-stage AHRI-matched system at about 15–17 SEER2, Manual J and D on file, duct leakage test at 4 cfm per 100 sq ft or less.",
      premium: "Variable-speed heat pump or communicating system at about 18 SEER2 or better, with HSPF2 stated, Manual J/S/D and commissioning report.",
    },
    price: { economy: "about $7,600 average", standard: "about $8,300 average", premium: "about $10,600 average" },
    unit: "AC and gas furnace for a 2,000 sq ft home, installed (12.4 / 14.3 / 16.1 SEER2)",
    source: { label: "This Old House, HVAC cost for a 2,000 sq ft home (2026)", url: "https://www.thisoldhouse.com/heating-cooling/air-conditioner-cost-for-2000-square-foot-home" },
  },
  water_heater: {
    spec: {
      economy: "Tank water heater, capacity and UEF stated, with T&P relief piped to the floor or outside.",
      standard: "Tankless gas water heater sized in gallons per minute for the fixtures, with the maker's venting and gas sizing.",
      premium: "Heat pump water heater, UEF stated, in a space that meets the maker's room-size and clearance rules.",
    },
    price: { economy: "$600–$2,500", standard: "$1,000–$4,000", premium: "$1,200–$4,600" },
    unit: "installed",
    source: { label: "Fixr, water heater installation cost by type (2026)", url: "https://www.fixr.com/costs/install-water-heater" },
  },
  appliances: {
    spec: {
      economy: "Appliance models listed by number on the schedule, with install sheets given to the cabinet maker.",
      standard: "Mid-range appliance package by model number, dishwasher at or below the stated decibel rating, install sheets before cabinet release.",
      premium: "Built-in and pro appliances by model number, with dedicated circuits, gas sizing and hood make-up air shown on the plans.",
    },
    price: { economy: "about $2,200", standard: "about $7,000", premium: "about $13,000" },
    unit: "example package totals (appliances only)",
    source: { label: "Dwell, kitchen appliance packages by budget", url: "https://www.dwell.com/article/best-kitchen-appliance-packages-f97ac636" },
  },
  garage_door: {
    spec: {
      economy: "Single-layer steel door, size and model named, with a listed opener and safety reversing.",
      standard: "Insulated 3-layer steel door, R-value and wind rating stated, with weather seals and a listed opener.",
      premium: "Wood or carriage-style composite door, finish and wind rating stated, opener sized for the door weight.",
    },
    price: { economy: "$750–$1,500", standard: "$1,000–$2,500", premium: "$1,800–$4,500" },
    unit: "per door, installed",
    source: { label: "Clopay garage door price guide", url: "https://www.clopaydoor.com/residential/garage-door-price-guide" },
  },
  interior_doors: {
    spec: {
      economy: "Hollow-core molded doors, style named, with hardware finish stated.",
      standard: "Solid-core molded doors, style named, 3 hinges per door, hardware finish stated.",
      premium: "Solid wood or custom doors, species or material named, finished on all six sides.",
    },
    price: { economy: "$30–$400", standard: "$70–$500", premium: "$160–$590" },
    unit: "per door (prehung, door only)",
    source: { label: "Angi, interior door cost by type", url: "https://angi.com/articles/how-much-does-it-cost-install-interior-door.htm" },
  },
  paint: {
    spec: {
      economy: "One coat of primer and two finish coats, product line and sheen named per room.",
      standard: "Mid-line washable paint, eggshell walls and semi-gloss trim, primer plus two coats.",
      premium: "Premium low-VOC paint over Level 5 walls in named rooms, primer plus two coats.",
    },
    priceAll: "$2–$6 per sq ft of floor area, paint and labor (product level moves you within the range)",
    source: { label: "HomeAdvisor, interior painting cost", url: "https://www.homeadvisor.com/cost/painting/paint-a-home-interior/" },
  },
  lumber: { spec: { economy: "Studs and plates of the species and grade on the structural plans, grade-stamped.", standard: "No. 2 or better dimension lumber as the plans name, grade-stamped, no substitutions.", premium: "Engineered lumber (LVL, I-joists) where the plans show it, installed per the maker's sheet with no field cuts." } },
  sheathing: { spec: { economy: "OSB of the thickness and span rating on the plans, nailed per the nail schedule.", standard: "OSB or plywood per the plans with panel edges on framing and 1/8 inch gaps.", premium: "Integrated sheathing system (ZIP System or equal) with taped seams per the maker." } },
  wrb: { spec: { economy: "House wrap lapped 2 in horizontally and 6 in vertically, upper over lower.", standard: "Named house wrap (Tyvek or equal) with the maker's tapes and flashing, installed per its warranty sheet.", premium: "Fluid-applied membrane at the maker's stated thickness, with matching flashing products." } },
  drywall: { spec: { economy: "1/2 in board on walls, Level 4 finish.", standard: "5/8 in Type X where the plans show it, Level 4 finish elsewhere.", premium: "Level 5 skim coat in the rooms named in the contract." } },
};

/** Notes that apply to some houses, keyed by category id. `when` uses lib/build-profile applies(). */
export const hazardNotes = {
  windows: [
    { when: { wind: true }, text: "Your area builds for hurricane wind: windows and doors must be impact-rated or protected by approved shutters, with a design pressure that meets the plans. That comes before any budget level." },
    { when: { minZone: 3 }, text: "Energy code target for your climate: U-factor 0.30 or lower on the NFRC label (2021 IECC, zones 3–8)." },
    { when: { maxZone: 3 }, text: "Hot climate: look for a solar heat gain coefficient (SHGC) of 0.25 or lower on the NFRC label (2021 IECC, zones 1–3)." },
  ],
  roofing: [
    { when: { wind: true }, text: "High wind: choose shingles rated ASTM D7158 Class H (or D3161 Class F) and the maker's high-wind nailing, or a roof system rated for the design wind speed on your permit." },
    { when: { wildfire: true }, text: "High wildfire risk: the roof must be Class A fire-rated." },
    { when: { tornado: true }, text: "Hail is common in your region: impact-resistant Class 4 shingles (UL 2218) can lower insurance premiums. Ask your insurer." },
  ],
  siding: [
    { when: { wildfire: true }, text: "High wildfire risk: noncombustible siding such as fiber cement or masonry is the safer choice; avoid vinyl next to vegetation." },
    { when: { wind: true }, text: "High wind: use siding rated for your design wind speed and the maker's high-wind fastening." },
  ],
  hvac: [
    { when: { minZone: 5 }, text: "Cold climate: if you choose a heat pump, pick a cold-climate model rated to keep heating at low outdoor temperatures, or a dual-fuel system with a furnace backup." },
    { when: { maxZone: 2 }, text: "Hot, humid climate: variable-speed or two-stage equipment controls humidity better. Ask for the latent (moisture) capacity in the Manual S selection." },
  ],
  water_heater: [{ when: { seismic: true }, text: "Earthquake area: tank water heaters must be strapped top and bottom into studs." }],
  garage_door: [{ when: { wind: true }, text: "High wind: the garage door must carry a wind-load rating that meets your permit. It is often the weakest opening in a storm." }],
  appliances: [{ when: { wildfire: true }, text: "Wildfire areas: gutter guards and ember-resistant vents matter more than appliance upgrades for insurance." }],
};

/** item slug → category ids, for the new categories. */
export const moreItemCategories = {
  "duct-layout": ["hvac"],
  "returns": ["hvac"],
  "set-plumbing-fixtures": ["water_heater"],
  "set-cabinets": ["countertops"],
  "set-appliances": ["appliances"],
  "impact-openings": ["garage_door"],
  "set-exterior-doors": ["garage_door"],
  "install-trim": ["interior_doors"],
  "paint-walls": ["paint"],
};
