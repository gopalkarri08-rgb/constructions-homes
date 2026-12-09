/**
 * Common owner selections and the stage each must be decided before.
 * Decide-by stage is when the choice changes rough-in, ordering or framing;
 * long-lead items (windows, cabinets) are pulled earlier on purpose.
 */
export const SELECTION_TEMPLATE = [
  { category: "Exterior", item: "Windows and exterior doors", stage_slug: "framing", why: "Rough openings are framed to the window sizes; lead times are often 6–12 weeks." },
  { category: "Exterior", item: "Roofing material and color", stage_slug: "framing" },
  { category: "Exterior", item: "Garage door", stage_slug: "dry-in" },
  { category: "Exterior", item: "Siding, brick or stone, and colors", stage_slug: "dry-in" },
  { category: "Plumbing", item: "Tubs and shower bases", stage_slug: "mep-rough-in", why: "Tubs and shower pans are set before the walls close." },
  { category: "Plumbing", item: "Shower valves and faucet styles", stage_slug: "mep-rough-in", why: "The valve body is installed at rough-in and must match the trim you buy." },
  { category: "Plumbing", item: "Water heater type", stage_slug: "mep-rough-in" },
  { category: "Electrical", item: "Lighting plan, outlets and switches", stage_slug: "mep-rough-in", why: "Moving a box after drywall costs far more than before." },
  { category: "Electrical", item: "Low-voltage: network, TV, security", stage_slug: "mep-rough-in" },
  { category: "HVAC", item: "Heating and cooling system, thermostat", stage_slug: "mep-rough-in" },
  { category: "Kitchen", item: "Appliances (sizes and fuel)", stage_slug: "mep-rough-in", why: "Gas or electric, venting and outlet locations depend on the models." },
  { category: "Kitchen", item: "Cabinets: kitchen and baths", stage_slug: "mep-rough-in", why: "Cabinet layout sets plumbing and outlet locations; lead times are often 6–10 weeks." },
  { category: "Interior", item: "Fireplace", stage_slug: "framing" },
  { category: "Interior", item: "Flooring", stage_slug: "drywall" },
  { category: "Interior", item: "Tile: showers, floors, backsplash", stage_slug: "drywall" },
  { category: "Interior", item: "Interior doors and trim", stage_slug: "drywall" },
  { category: "Interior", item: "Paint colors", stage_slug: "drywall" },
  { category: "Kitchen", item: "Countertops", stage_slug: "interior-finishes", why: "Templated after cabinets are installed." },
  { category: "Interior", item: "Light fixtures and fans", stage_slug: "interior-finishes" },
  { category: "Plumbing", item: "Sinks, toilets and faucet trims", stage_slug: "interior-finishes" },
  { category: "Interior", item: "Cabinet and door hardware", stage_slug: "interior-finishes" },
  { category: "Interior", item: "Mirrors, shower glass, bath accessories", stage_slug: "interior-finishes" },
  { category: "Exterior", item: "Driveway and walkways", stage_slug: "exterior-handover" },
  { category: "Exterior", item: "Landscaping and irrigation", stage_slug: "exterior-handover" },
];

/** Which renovation scopes each selection belongs to. Items not listed fit any scope that touches finishes. */
const SCOPE_TAGS = {
  "Windows and exterior doors": ["windows", "exterior", "whole"],
  "Roofing material and color": ["roof", "whole"],
  "Garage door": ["exterior", "whole"],
  "Siding, brick or stone, and colors": ["exterior", "whole"],
  "Tubs and shower bases": ["bath", "plumbing", "basement", "whole"],
  "Shower valves and faucet styles": ["bath", "plumbing", "basement", "whole"],
  "Water heater type": ["plumbing", "whole"],
  "Lighting plan, outlets and switches": ["kitchen", "bath", "walls", "basement", "electrical", "whole"],
  "Low-voltage: network, TV, security": ["electrical", "basement", "whole"],
  "Heating and cooling system, thermostat": ["hvac", "basement", "whole"],
  "Appliances (sizes and fuel)": ["kitchen", "whole"],
  "Cabinets: kitchen and baths": ["kitchen", "bath", "whole"],
  Fireplace: ["whole"],
  Flooring: ["kitchen", "bath", "walls", "basement", "whole"],
  "Tile: showers, floors, backsplash": ["kitchen", "bath", "basement", "whole"],
  "Interior doors and trim": ["walls", "basement", "whole"],
  "Paint colors": ["kitchen", "bath", "walls", "basement", "whole"],
  Countertops: ["kitchen", "bath", "whole"],
  "Light fixtures and fans": ["kitchen", "bath", "walls", "basement", "electrical", "whole"],
  "Sinks, toilets and faucet trims": ["kitchen", "bath", "plumbing", "basement", "whole"],
  "Cabinet and door hardware": ["kitchen", "bath", "whole"],
  "Mirrors, shower glass, bath accessories": ["bath", "basement", "whole"],
  "Driveway and walkways": ["exterior", "whole"],
  "Landscaping and irrigation": ["exterior", "whole"],
};

/** Items an addition of this type normally does not need. */
const ADDITION_SKIP = {
  garage: ["Garage door", "Roofing material and color", "Fireplace", "Driveway and walkways", "Landscaping and irrigation"],
  second_story: ["Garage door", "Driveway and walkways", "Landscaping and irrigation", "Fireplace"],
  room: ["Garage door", "Driveway and walkways"],
  detached: ["Garage door"],
};

/** The starter list for this project: new homes get everything; renovations and additions get what fits. */
export function selectionTemplateFor(project) {
  const type = project?.construction_type;
  if (type === "major_renovation") {
    const scope = Array.isArray(project.scope) ? project.scope : [];
    if (!scope.length) return SELECTION_TEMPLATE;
    return SELECTION_TEMPLATE.filter((row) => (SCOPE_TAGS[row.item] ?? []).some((tag) => scope.includes(tag)));
  }
  if (type === "addition") {
    const skip = new Set(ADDITION_SKIP[project.addition_type] ?? []);
    return SELECTION_TEMPLATE.filter((row) => !skip.has(row.item));
  }
  return SELECTION_TEMPLATE;
}
