import "server-only";
import { applies } from "@/lib/build-profile";
import { extras, hazardNotes, moreCategories, moreItemCategories } from "./products-more";

/**
 * US material options for a wood-frame house.
 * Tiers are a practical grouping for this guide, not a maker's ranking.
 * These are trade-offs, not instructions to buy a brand.
 */

const PRODUCT_DISCLAIMER =
  "Brands are examples at each level, in no paid order: we take no commissions. Prices are national installed ranges from the cost guides named; local prices vary. Your plans, the energy code for your climate zone, and the warranties in your contract govern the job.";

function brand(tier, name, grade, standard, warranty, features) {
  return { tier, name, grade, standard, warranty, features };
}

const baseCategories = [
  {
    id: "lumber",
    title: "Framing lumber",
    buy: "Studs, joists, and headers in the grade the structural plans name.",
    standard: "Grade stamps from a grading agency. The plans name species and grade for beams and headers.",
    brands: [
      brand(
        "economy",
        "SPF stud grade",
        "Stud or No. 2 spruce-pine-fir",
        "Grade stamp on the board",
        "No homeowner warranty on commodity lumber. The stamp is the specification.",
        ["Common, lower-cost stud stock.", "A stud grade is not a substitute for a header the plan sizes in a stronger grade."],
      ),
      brand(
        "standard",
        "Douglas fir or hem-fir No. 2",
        "No. 2 dimension lumber",
        "Grade stamp on the board",
        "No homeowner warranty card. Reject boards that do not match the grade the plan calls for.",
        ["A common structural grade for joists and plates.", "Still follow the plan if it names a select structural or engineered member."],
      ),
      brand(
        "premium",
        "Engineered lumber",
        "LVL, LSL, or I-joists as specified",
        "Manufacturer's span sheet, not a visual grade stamp alone",
        "The warranty is the manufacturer's, and only if the member is not cut or notched against the sheet.",
        ["Used where a sawn beam would be deeper than the plan allows.", "Do not rip an I-joist or an LVL to make it fit."],
      ),
    ],
  },
  {
    id: "sheathing",
    title: "Wall and roof sheathing",
    buy: "OSB or plywood of the thickness and span rating on the plans.",
    standard: "Panel stamp with thickness and span rating. APA or an equivalent grading mark is the usual stamp.",
    brands: [
      brand(
        "economy",
        "Commodity OSB",
        "The thickness on the plan, often 7/16 inch on walls",
        "Span rating stamped on the sheet",
        "No homeowner warranty beyond the grade stamp.",
        ["Usually the lower first cost.", "Edges swell if the sheet sits in rain. Cover it during dry-in."],
      ),
      brand(
        "standard",
        "Exposure-rated plywood",
        "CDX or the grade the plan names",
        "Span rating and exposure stamp",
        "The stamp is the spec. A thicker sheet than the plan is a cost choice, not a requirement.",
        ["Often more forgiving of a rain delay than commodity OSB.", "Costs more for the same span."],
      ),
      brand(
        "premium",
        "Zip System or similar coated panel",
        "Structural panel with an integral weather barrier",
        "Manufacturer install sheet, including the taped seams",
        "The coating warranty depends on the taped seams the maker specifies.",
        ["Combines sheathing and a weather layer.", "The tape is part of the system. Untaped seams are not the product you paid for."],
      ),
    ],
  },
  {
    id: "wrb",
    title: "Weather-resistive barrier",
    buy: "The drainage plane behind the siding: a house wrap or a fluid-applied membrane.",
    standard: "Install the product in the laps and with the flashing sequence the manufacturer publishes.",
    brands: [
      brand(
        "economy",
        "Basic house wrap",
        "Woven or perforated polyolefin wrap",
        "Manufacturer lap diagram",
        "Warranty usually requires the published laps and flashing, not a staple pattern alone.",
        ["Lower cost and widely available.", "It only works if the upper layer laps over the lower one."],
      ),
      brand(
        "standard",
        "DuPont Tyvek or similar",
        "Non-perforated house wrap",
        "Manufacturer install guide",
        "Read the warranty. Reverse laps and untaped windows are a common reason it does not apply.",
        ["A widely specified wrap.", "Still needs sill pans and head flashing. The wrap is not the whole window detail."],
      ),
      brand(
        "premium",
        "Fluid-applied membrane",
        "A rolled or sprayed coating on the sheathing",
        "Manufacturer mil thickness and cure time",
        "Warranty follows the thickness and the flashing accessories in that system.",
        ["Useful on complicated shapes.", "Costs more and is only as good as the thickness that was actually applied."],
      ),
    ],
  },
  {
    id: "windows",
    title: "Windows and exterior doors",
    buy: "The series, size, and glass on the window schedule, set with a drained sill.",
    standard: "NFRC label for energy performance. Tempered glass where the code requires it near wet floors and doors.",
    brands: [
      brand(
        "economy",
        "Builder-grade vinyl",
        "Vinyl frame, insulated glass as labeled",
        "NFRC label on the glass",
        "Warranty length is on that series, often shorter than a premium line from the same company.",
        ["Lowest first cost.", "Frames can be less stiff on large openings. Check the size against the schedule."],
      ),
      brand(
        "standard",
        "Andersen or Pella 100/200-class vinyl or composite",
        "A named series, not “a vinyl window”",
        "NFRC label and the series warranty sheet",
        "The warranty is the series you ordered. A different series is a substitution.",
        ["Widely sold mid lines.", "Compare the U-factor on the label to the energy forms, not the brochure."],
      ),
      brand(
        "premium",
        "Fiberglass or clad-wood (Marvin, or a premium Andersen or Pella line)",
        "Fiberglass or aluminum-clad wood",
        "NFRC label; manufacturer finish warranty",
        "Longer finish and glass warranties are printed on the premium series. Confirm which one was ordered.",
        ["Stiffer frames and more finish choices.", "The cost jump is large. It is not required for a code-compliant house."],
      ),
    ],
  },
  {
    id: "roofing",
    title: "Roofing",
    buy: "The roofing system on the selection sheet, including underlayment and flashing.",
    standard: "Manufacturer installation instructions. Many shingle warranties require their starter and hip pieces.",
    brands: [
      brand(
        "economy",
        "3-tab or basic architectural shingle",
        "Asphalt shingle, a stated wind rating",
        "Manufacturer install sheet",
        "A basic limited warranty is common. It is not a labor warranty unless the contract says so.",
        ["Lower cost.", "A lighter shingle is a look and a warranty trade-off, not a code failure by itself."],
      ),
      brand(
        "standard",
        "GAF, Owens Corning, or CertainTeed architectural shingle",
        "Architectural asphalt, the named warranty length",
        "That brand's system sheet, including ice barrier where the climate needs it",
        "The longer warranties usually require the brand's full system and a certified installer. Read that line.",
        ["The usual custom-home shingle.", "Color and warranty length should match the selection, not the bundle that was on the truck."],
      ),
      brand(
        "premium",
        "Standing-seam metal",
        "Steel or aluminum panel, a stated gauge",
        "Manufacturer detail for eaves, ridges, and roof-to-wall joints",
        "Finish warranties are longer and only apply to the coated system that was specified.",
        ["Higher first cost, different snow and rain behavior.", "A roofer who usually shingles may not be the right installer. Ask who warrants the labor."],
      ),
    ],
  },
  {
    id: "insulation",
    title: "Insulation",
    buy: "The R-values on the energy forms for your climate zone, installed at the thickness those values require.",
    standard: "IECC climate-zone levels as adopted by your jurisdiction. The permit forms are the target.",
    brands: [
      brand(
        "economy",
        "Fiberglass batts",
        "Unfaced or faced, the R-value printed on the batt",
        "Fitted to the cavity, not compressed",
        "The printed R-value assumes the batt is at full thickness.",
        ["Lowest material cost.", "Gaps and compression throw away the rating. Air sealing is a separate step."],
      ),
      brand(
        "standard",
        "Blown fiberglass or cellulose",
        "Installed depth marked in the attic",
        "Coverage chart on the bag for the target R-value",
        "Settling is part of the cellulose discussion. Installers use the chart, not a guessed depth.",
        ["Fills odd bays better than batts.", "Still needs air sealing at the plates. Blown insulation is not a seal."],
      ),
      brand(
        "premium",
        "Spray foam",
        "Open-cell or closed-cell, a stated thickness",
        "Manufacturer thickness for the R-value you are buying",
        "Warranties follow thickness and the ignition barrier the maker requires in some locations.",
        ["Seals air and insulates in one product.", "Costs more. Open-cell and closed-cell are not interchangeable at the same thickness."],
      ),
    ],
  },
  {
    id: "drywall",
    title: "Drywall",
    buy: "Gypsum board of the type and finish level in the specification.",
    standard: "Finish levels are an industry description: Level 4 is a typical painted wall. Level 5 adds a skim.",
    brands: [
      brand(
        "economy",
        "Half-inch regular board",
        "1/2 inch gypsum on ordinary walls",
        "A stated finish level in the specification",
        "No meaningful brand warranty for a painted wall. The finish level is the contract.",
        ["The usual, lower-cost wall.", "Not the board for a fire separation or a shower."],
      ),
      brand(
        "standard",
        "5/8 inch Type X where the plans mark it",
        "Type X at garage separations and rated ceilings",
        "The plan locations, not the whole house by default",
        "The rating depends on the assembly, not only the board name.",
        ["Use it where the plan shows a rated assembly.", "Using it everywhere costs more and is not automatically better."],
      ),
      brand(
        "premium",
        "Level 5 skim in selected rooms",
        "A skim coat over a Level 4 finish",
        "Rooms named in writing",
        "This is labor, not a brand. The warranty is the painter's and the contract.",
        ["Helps under dark paint and strong side light.", "A whole-house skim is a budget choice. Closets rarely need it."],
      ),
    ],
  },
  {
    id: "siding",
    title: "Siding",
    buy: "The cladding on the elevation, installed over the weather barrier with the clearances the maker wants.",
    standard: "Manufacturer clearances at grade and at roofs. The weather barrier is still required behind it.",
    brands: [
      brand(
        "economy",
        "Vinyl siding",
        "A stated thickness and profile",
        "Manufacturer clearance and fastening slot",
        "Fade and hail warranties vary by line. The cheap line and the thick line are different warranties.",
        ["Lower first cost and little painting.", "It is not the waterproof layer, and a thin panel dents."],
      ),
      brand(
        "standard",
        "Fiber cement, such as James Hardie",
        "Lap or panel, the specified finish",
        "Hardie or equivalent install sheet, including clearances",
        "Finish warranties are long only on the factory finish, installed as the sheet shows.",
        ["Holds paint and is common on custom homes.", "It costs more than vinyl and is heavy to install. Clearances at the roof are not optional."],
      ),
      brand(
        "premium",
        "Wood or engineered wood siding",
        "A species or a treated product, back-primed",
        "Finish schedule: primer and coats",
        "You own the maintenance. The warranty is mostly the finish system, not a promise the wood never moves.",
        ["The look many elevations specify.", "Higher install cost and repainting. It still needs the weather barrier and flashing behind it."],
      ),
    ],
  },
  {
    id: "flooring",
    title: "Flooring",
    buy: "The product on the selection sheet, in the rooms named there.",
    standard: "Manufacturer acclimation and underlayment notes.",
    brands: [
      brand(
        "economy",
        "Luxury vinyl plank",
        "A stated wear layer thickness",
        "Maker's underlayment and flatness note",
        "Wear warranties depend on the wear layer. A thicker wear layer is the useful comparison.",
        ["Handles a mudroom better than wood and usually costs less.", "The cheap wear layer shows scratches sooner."],
      ),
      brand(
        "standard",
        "Engineered hardwood",
        "A stated wear-layer thickness and finish",
        "Acclimation in a conditioned house",
        "Finish warranties are on the factory finish. Site conditions that cup the floor are an install issue.",
        ["Looks like wood with less movement than solid plank.", "Still a poor choice in a wet room."],
      ),
      brand(
        "premium",
        "Site-finished solid hardwood",
        "Species and a site-applied finish",
        "The house closed and conditioned before sanding",
        "You can refinish it later. The first finish is only as good as the dry, clean house it was applied in.",
        ["Highest cost and the most repairable surface.", "It needs the HVAC running. Rushing it to hit a draw is how it cups."],
      ),
    ],
  },
  {
    id: "cabinets",
    title: "Cabinets",
    buy: "A layout measured in the field, at a price the allowance actually covers.",
    standard: "A signed layout with appliance openings, fillers, and finished ends.",
    brands: [
      brand(
        "economy",
        "Stock cabinets",
        "Fixed sizes from a catalog",
        "The catalog box, not a custom dimension",
        "Warranty is usually the box and the drawer slide, for a shorter term.",
        ["Fast and lower cost.", "Odd walls become fillers. Confirm the allowance buys the boxes and the install."],
      ),
      brand(
        "standard",
        "Semi-custom",
        "More sizes and finishes, still a manufacturer's box",
        "A signed shop drawing",
        "Read whether the warranty covers the finish and the hinges, and for how long.",
        ["The usual custom-home kitchen.", "Lead time is weeks to months. Field measure before the release."],
      ),
      brand(
        "premium",
        "Local custom shop",
        "Built to the measured wall",
        "Shop drawings you sign",
        "The warranty is the shop's, and it should be in the contract, not assumed.",
        ["Fits awkward rooms.", "The longest lead time and the highest cost. A change after release is a new change order."],
      ),
    ],
  },
  {
    id: "plumbing",
    title: "Plumbing fixtures",
    buy: "The faucet, shower, and toilet models that match the valves already in the wall.",
    standard: "The rough-in and the trim kit have to be the same series.",
    brands: [
      brand(
        "economy",
        "Builder-grade fixtures",
        "A basic toilet and a washerless faucet",
        "The model number on the selection sheet",
        "Shorter finish and cartridge warranties are normal at this price.",
        ["Fits a tight allowance.", "Finishes wear sooner. Confirm the valve in the wall matches the trim."],
      ),
      brand(
        "standard",
        "Delta, Moen, or Kohler mid lines",
        "A named series with a replaceable cartridge",
        "That series' rough-in valve",
        "Cartridge warranties are often long. The finish warranty is shorter. Read both.",
        ["Widely stocked, so a trim piece can be replaced later.", "The showroom upgrade above the allowance is a change order."],
      ),
      brand(
        "premium",
        "Kohler or similar premium series",
        "Heavier castings, a named finish",
        "Matching valve and trim from that series",
        "The printed warranty is on that series only. A mixed valve and trim can void it.",
        ["More finish choices and often a longer finish warranty.", "It does not fix a rough-in that is in the wrong place."],
      ),
    ],
  },
];

const baseItemCategories = {
  "check-joists": ["lumber"],
  "check-studs": ["lumber"],
  "check-headers": ["lumber"],
  "hang-sheathing": ["sheathing"],
  "check-subfloor": ["sheathing"],
  "install-wrb": ["wrb"],
  "set-windows": ["windows"],
  "impact-openings": ["windows"],
  "set-exterior-doors": ["windows"],
  "install-shingles": ["roofing"],
  "install-underlayment": ["roofing"],
  "install-cavity": ["insulation"],
  "check-r-value": ["insulation"],
  "hang-board": ["drywall"],
  "choose-level": ["drywall"],
  "install-siding": ["siding"],
  "lay-floors": ["flooring"],
  "set-cabinets": ["cabinets"],
  "set-plumbing-fixtures": ["plumbing"],
  "pressure-test": ["plumbing"],
};

export const categories = [...baseCategories, ...moreCategories].map((category) => ({
  ...category,
  ...(extras[category.id] ?? {}),
  hazardNotes: hazardNotes[category.id] ?? [],
}));

const itemCategories = { ...baseItemCategories };
for (const [slug, ids] of Object.entries(moreItemCategories)) {
  itemCategories[slug] = [...new Set([...(itemCategories[slug] ?? []), ...ids])];
}

const byId = new Map(categories.map((category) => [category.id, category]));

/**
 * Product categories for a check, with the notes that apply to this house.
 * profile: from lib/build-profile (or null for no house).
 */
export function categoriesForItem(itemSlug, profile = null) {
  return (itemCategories[itemSlug] || [])
    .map((id) => byId.get(id))
    .filter(Boolean)
    .map((category) => ({
      ...category,
      notes: profile ? category.hazardNotes.filter((note) => applies(note.when, profile)).map((note) => note.text) : [],
    }));
}

export const PRODUCTS_UPDATED = "December 2026";

export function assertProductMap(itemSlugs) {
  const tiers = new Set(["economy", "standard", "premium"]);
  if (categories.length < 18) throw new Error("Expected the US material categories");
  for (const category of categories) {
    if (category.brands.length < 3 || category.brands.length > 5) {
      throw new Error(`${category.id} needs 3 to 5 options`);
    }
    const seen = new Set(category.brands.map((entry) => entry.tier));
    for (const tier of tiers) {
      if (!seen.has(tier)) throw new Error(`${category.id} is missing the ${tier} tier`);
    }
    for (const entry of category.brands) {
      if (!entry.name || !entry.grade || !entry.standard || !entry.warranty || entry.features.length < 2) {
        throw new Error(`Thin brand data on ${category.id} / ${entry.name}`);
      }
    }
  }
  for (const slug of Object.keys(itemCategories)) {
    if (!itemSlugs.has(slug)) throw new Error(`Product map points at unknown item ${slug}`);
  }
}

export { PRODUCT_DISCLAIMER };
