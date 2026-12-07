/**
 * Typical cost and time figures for a new single-family home, for budgeting and draw schedules.
 *
 * Stage shares: NAHB Cost of Constructing a Home 2024 (national averages of construction cost:
 * site work 7.6%, foundations 10.5%, framing 16.6%, exterior finishes 13.4%, major systems 19.2%,
 * interior finishes 24.1%, final steps 6.5%, other 2.1%). Exterior finishes are split between
 * dry-in (roofing, windows and doors) and the exterior stage (siding); interior finishes are
 * split between insulation, drywall and the rest. Those splits are approximate.
 *
 * Weeks: NAHB HMI survey, October 2026 (built-for-sale homes; custom homes usually take longer).
 * Months: US Census Survey of Construction 2024, contractor-built homes, permit to completion.
 * Cost per square foot: median for contractor-built (custom) homes started in 2024, excluding
 * the lot, by Census division (NAHB analysis of Census data, October 2025).
 */

import { publicStages } from "@/data/stages-public";

export const COST_SOURCES = [
  { label: "NAHB, Cost of Constructing a Home 2024", url: "https://www.nahb.org/blog/2025/01/cost-of-construction-survey-2024" },
  { label: "NAHB, stage durations (October 2026 survey)", url: "https://eyeonhousing.org/2026/11/interior-finishes-the-most-time-consuming-stage-of-single-family-construction/" },
  { label: "NAHB, square-foot prices by division (2024 starts)", url: "https://eyeonhousing.org/2025/10/square-foot-prices/" },
  { label: "NAHB, build times from the Census Survey of Construction", url: "https://eyeonhousing.org/2025/09/single-family-homes-are-built-faster-in-2024/" },
];

const WEEKS = {
  "site-preparation-foundation": "about 4–5",
  framing: "about 4",
  "dry-in": "about 2",
  "mep-rough-in": "about 4",
  "insulation-air-sealing": "about 1",
  drywall: "about 2",
  "interior-finishes": "about 6–7",
  "exterior-handover": "about 4–5",
};

/**
 * One cost split for the whole site: the stage shares in data/stages-public (NAHB 2024 line
 * items), plus the two NAHB groups that are not a building stage. Together they add to 100.
 */
export const STAGE_COST = Object.fromEntries(publicStages.map((stage) => [stage.slug, { share: stage.costShare, weeks: WEEKS[stage.slug] }]));

export const NON_STAGE_COST = [
  { key: "fees", title: "Permits, design and site fees", share: 7.6, note: "Usually paid at signing or with the first draw." },
  { key: "other", title: "Other costs", share: 2.1, note: "Often spread across the draws." },
];

export const NATIONAL = {
  costPerSqft: 166,
  customMonths: 12,
  constructionShareOfPrice: 64.4,
};

const DIVISION_OF_STATE = {
  "New England": ["Connecticut", "Maine", "Massachusetts", "New Hampshire", "Rhode Island", "Vermont"],
  "Middle Atlantic": ["New Jersey", "New York", "Pennsylvania"],
  "East North Central": ["Illinois", "Indiana", "Michigan", "Ohio", "Wisconsin"],
  "West North Central": ["Iowa", "Kansas", "Minnesota", "Missouri", "Nebraska", "North Dakota", "South Dakota"],
  "South Atlantic": ["Delaware", "District of Columbia", "Florida", "Georgia", "Maryland", "North Carolina", "South Carolina", "Virginia", "West Virginia"],
  "East South Central": ["Alabama", "Kentucky", "Mississippi", "Tennessee"],
  "West South Central": ["Arkansas", "Louisiana", "Oklahoma", "Texas"],
  Mountain: ["Arizona", "Colorado", "Idaho", "Montana", "Nevada", "New Mexico", "Utah", "Wyoming"],
  Pacific: ["Alaska", "California", "Hawaii", "Oregon", "Washington"],
};

/** Median custom-home cost per sq ft, excluding the lot. `approx` marks figures the source gave as a bound. */
const DIVISION_COST = {
  "New England": { value: 190, approx: "over" },
  "Middle Atlantic": { value: 188 },
  "East North Central": { value: 186 },
  "West North Central": { value: 166, approx: "national" },
  "South Atlantic": { value: 155 },
  "East South Central": { value: 129, approx: "under" },
  "West South Central": { value: 138, approx: "under" },
  Mountain: { value: 169, approx: "over" },
  Pacific: { value: 167 },
};

export function regionCost(state) {
  const division = Object.keys(DIVISION_OF_STATE).find((name) => DIVISION_OF_STATE[name].includes(state));
  if (!division) return { division: "United States", value: NATIONAL.costPerSqft, approx: null };
  return { division, ...DIVISION_COST[division] };
}

export function describeRegionCost(cost) {
  const dollars = `$${cost.value}`;
  if (cost.approx === "over") return `about ${dollars} or more`;
  if (cost.approx === "under") return `about ${dollars} or less`;
  if (cost.approx === "national") return `about ${dollars} (national median; this region is not reported separately)`;
  return `about ${dollars}`;
}
