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
