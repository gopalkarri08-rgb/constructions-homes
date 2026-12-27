/**
 * Which states each guide talks about by name. Drives the state links under a guide and the
 * guide list on each state page. Only add a state when the guide's text covers it.
 */
export const GUIDE_STATES = {
  "building-a-house-outside-city-limits-texas": ["Texas"],
  "post-tension-slab-inspection-texas": ["Texas"],
  "builder-deposit-new-construction": ["Florida", "Maryland", "Texas"],
  "how-much-deposit-should-a-builder-ask-for": ["California", "Maine", "Maryland", "Massachusetts", "Nevada", "Pennsylvania"],
  "how-to-fire-a-contractor-mid-project": ["Arizona", "Connecticut", "Hawaii", "Maryland", "Minnesota", "Virginia", "Washington"],
  "lien-waivers-explained": ["California", "Texas"],
  "building-in-a-hurricane-zone": [
    "Alabama", "Florida", "Georgia", "Hawaii", "Louisiana", "Mississippi", "North Carolina", "South Carolina", "Texas", "Virginia",
  ],
  "building-in-earthquake-country": ["Alaska", "Arkansas", "California", "Kentucky", "Missouri", "Oregon", "Tennessee", "Utah", "Washington"],
  "radon-resistant-new-construction": ["Kentucky", "Ohio", "Pennsylvania"],
  "do-i-need-a-private-inspector": ["Arizona", "Colorado", "Kansas", "Missouri", "Texas", "Vermont", "Wyoming"],
};

/** Guides that help in any state, used to fill the list on a state page. */
const EVERYWHERE = [
  "how-much-deposit-should-a-builder-ask-for",
  "pre-drywall-walkthrough-checklist",
  "foundation-inspection-checklist",
  "electrical-rough-in-checklist",
  "how-to-compare-builder-bids",
];

/** Guide slugs for a state page: ones that name the state, then ones that fit its conditions, then general ones. */
export function guidesForState(state, { deepFrost = false, highRadon = false, noStateCode = false } = {}, limit = 6) {
  const named = Object.keys(GUIDE_STATES).filter((slug) => GUIDE_STATES[slug].includes(state));
  const fitting = [
    noStateCode ? "do-i-need-a-private-inspector" : null,
    deepFrost ? "how-deep-should-footings-be" : null,
    highRadon ? "radon-resistant-new-construction" : null,
  ].filter(Boolean);
  return [...new Set([...named, ...fitting, ...EVERYWHERE])].slice(0, limit);
}
