/**
 * Turns the member's house details into the facts that decide which checks they see.
 * Plain data, safe on the server and in the browser.
 *
 * Climate zones per state follow the IECC climate-zone map (the same list as the
 * state_rules table). Hazard lists are broad, state-level flags; the item text
 * always tells the owner to confirm with the permit or the local building department.
 */

export const STATE_ZONES = {
  Alabama: [2, 3],
  Alaska: [5, 6, 7, 8],
  Arizona: [2, 3, 4, 5],
  Arkansas: [3, 4],
  California: [2, 3, 4, 5, 6],
  Colorado: [4, 5, 6, 7],
  Connecticut: [5],
  Delaware: [4],
  "District of Columbia": [4],
  Florida: [1, 2],
  Georgia: [2, 3, 4],
  Hawaii: [1],
  Idaho: [5, 6],
  Illinois: [4, 5],
  Indiana: [4, 5],
  Iowa: [5, 6],
  Kansas: [4, 5],
  Kentucky: [4],
  Louisiana: [2, 3],
  Maine: [6, 7],
  Maryland: [4, 5],
  Massachusetts: [5],
  Michigan: [5, 6, 7],
  Minnesota: [6, 7],
  Mississippi: [2, 3],
  Missouri: [4, 5],
  Montana: [6],
  Nebraska: [5],
  Nevada: [3, 5],
  "New Hampshire": [5, 6],
  "New Jersey": [4, 5],
  "New Mexico": [3, 4, 5],
  "New York": [4, 5, 6],
  "North Carolina": [3, 4, 5],
  "North Dakota": [6, 7],
  Ohio: [4, 5],
  Oklahoma: [3, 4],
  Oregon: [4, 5],
  Pennsylvania: [4, 5, 6],
  "Rhode Island": [5],
  "South Carolina": [3],
  "South Dakota": [5, 6],
  Tennessee: [3, 4],
  Texas: [2, 3, 4],
  Utah: [3, 5, 6],
  Vermont: [6],
  Virginia: [4, 5],
  Washington: [4, 5, 6],
  "West Virginia": [4, 5],
  Wisconsin: [6, 7],
  Wyoming: [5, 6, 7],
};

/** Hurricane wind design: statewide in Florida, along the coast elsewhere. */
const WIND_STATEWIDE = new Set(["Florida", "Hawaii"]);
const WIND_COASTAL = new Set([
  "Texas",
  "Louisiana",
  "Mississippi",
  "Alabama",
  "Georgia",
  "South Carolina",
  "North Carolina",
  "Virginia",
]);

/** Termite pressure high enough that builders treat soil or use a bait system as routine. */
const TERMITE_STATES = new Set([
  "Alabama",
  "Arizona",
  "Arkansas",
  "California",
  "Florida",
  "Georgia",
  "Hawaii",
  "Louisiana",
  "Mississippi",
  "Nevada",
  "New Mexico",
  "North Carolina",
  "Oklahoma",
  "South Carolina",
  "Tennessee",
  "Texas",
  "Virginia",
  "Kentucky",
]);

/** States with large areas of high predicted radon (EPA Zone 1). */
const RADON_STATES = new Set([
  "Colorado",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Minnesota",
  "Montana",
  "Nebraska",
  "North Dakota",
  "Ohio",
  "Pennsylvania",
  "South Dakota",
  "Utah",
  "Wisconsin",
  "Wyoming",
]);

/** States with large areas in the 250 mph tornado shelter zone (ICC 500), where safe rooms are common. */
const TORNADO_STATES = new Set([
  "Texas", "Oklahoma", "Kansas", "Nebraska", "Iowa", "Missouri", "Arkansas", "Louisiana",
  "Mississippi", "Alabama", "Tennessee", "Kentucky", "Illinois", "Indiana", "South Dakota",
]);

/** States with earthquake design categories D or E across large areas, used when no ZIP is saved. */
const SEISMIC_STATES = new Set(["California", "Washington", "Oregon", "Alaska", "Nevada", "Utah", "Hawaii", "Idaho", "Montana"]);

/** Expansive (shrink-swell) clay is a common foundation problem. */
const EXPANSIVE_STATES = new Set(["Texas", "Colorado", "Oklahoma", "Arizona", "Louisiana", "Mississippi", "California"]);

/**
 * Where residential inspections come from.
 * local: no statewide residential code; each city or county adopts one, and some rural areas have none.
 * cities: Texas, where counties generally cannot adopt a building code.
 */
// From the ICC code adoption chart (April 2026): no statewide residential code, or local enforcement only.
const LOCAL_CODE_STATES = new Set(["Alaska", "Arizona", "Colorado", "Illinois", "Kansas", "Missouri", "Nevada", "Vermont", "Wyoming", "Mississippi"]);
const CITY_ONLY_STATES = new Set(["Texas"]);

export function zonesForState(state) {
  return STATE_ZONES[state] ?? [];
}

/** One zone the house can be placed in without asking, or null if the state spans several. */
export function autoZone(state) {
  const zones = zonesForState(state);
  return zones.length === 1 ? zones[0] : null;
}

/** "statewide", "coastal" (the state has a hurricane coast), or null. */
export function windSetting(state) {
  if (WIND_STATEWIDE.has(state)) return "statewide";
  if (WIND_COASTAL.has(state)) return "coastal";
  return null;
}

export function inspectionSetting(state) {
  if (CITY_ONLY_STATES.has(state)) return "cities";
  if (LOCAL_CODE_STATES.has(state)) return "local";
  return "state";
}

export function buildProfile(project) {
  if (!project) return null;
  const state = project.state || "";
  const zones = zonesForState(state);
  const chosen = Number(project.climate_zone) || null;
  const zone = chosen ?? autoZone(state);
  // The coldest and warmest the house could be, when the exact zone is unknown.
  const coldest = zone ?? (zones.length ? Math.max(...zones) : null);
  const warmest = zone ?? (zones.length ? Math.min(...zones) : null);
  return {
    state,
    city: project.city || "",
    foundation: project.foundation_type || null,
    stories: project.stories || null,
    zone,
    zoneSource: chosen ? (project.county_fips ? "county" : "you") : zone ? "state" : null,
    zones,
    coldest,
    warmest,
    // Coastal states only get hurricane checks once the owner says the lot is near the coast.
    wind: WIND_STATEWIDE.has(state) ? "statewide" : WIND_COASTAL.has(state) && project.coastal ? "coastal" : null,
    askCoastal: WIND_COASTAL.has(state) && project.coastal == null,
    termite: TERMITE_STATES.has(state),
    // County radon zone when we have it (EPA zone 1 = highest); otherwise the state flag.
    radon: project.radon_zone ? project.radon_zone === 1 : RADON_STATES.has(state),
    radonZone: project.radon_zone ?? null,
    county: project.county_name || null,
    expansive: EXPANSIVE_STATES.has(state),
    inspections: inspectionSetting(state),
    // Earthquake: the USGS category for the ZIP when we have it, otherwise the state flag.
    seismicSdc: project.seismic_sdc || null,
    seismic: project.seismic_sdc ? /^[DE]/.test(project.seismic_sdc) : SEISMIC_STATES.has(state),
    wildfire: (project.wildfire_risk ?? 0) >= 4,
    tornado: TORNADO_STATES.has(state),
    newHome: !project.construction_type || project.construction_type === "new_custom",
    budget: project.budget_preference || null,
    budgetUsd: Number(project.budget_usd) || null,
    sizeSqft: Number(project.home_size_sqft) || null,
  };
}

/**
 * Does a conditional check apply to this house?
 * when: { foundation?: string[], wind?, termite?, radon?, expansive?, newHome?, minZone?: n, maxZone?: n }
 * Unknown foundation shows every foundation variant. Unknown hazards hide hazard checks.
 */
export function applies(when, profile) {
  if (!when) return true;
  if (when.foundation && profile?.foundation && !when.foundation.includes(profile.foundation)) return false;
  if (when.wind && !profile?.wind) return false;
  if (when.termite && !profile?.termite) return false;
  if (when.radon && !profile?.radon) return false;
  if (when.expansive && !profile?.expansive) return false;
  if (when.seismic && !profile?.seismic) return false;
  if (when.wildfire && !profile?.wildfire) return false;
  if (when.tornado && !profile?.tornado) return false;
  if (when.newHome && !profile?.newHome) return false;
  // minZone: the house is surely at least this cold (its zone, or the warmest zone in its state).
  if (when.minZone && !(profile?.warmest >= when.minZone)) return false;
  if (when.maxZone && !(profile?.coldest && profile.coldest <= when.maxZone)) return false;
  return true;
}

/**
 * 2021 IECC prescriptive insulation minimums (Table R402.1.3), by climate zone.
 * "ci" is continuous insulation board; "20+5ci" means R-20 in the cavity plus R-5 board.
 */
export const IECC_2021_INSULATION = {
  1: { ceiling: "R-30", wall: "R-13, or R-10 board only", floor: "R-13", basement: "None required", slab: "None required", crawl: "None required" },
  2: { ceiling: "R-49", wall: "R-13, or R-10 board only", floor: "R-13", basement: "None required", slab: "None required", crawl: "None required" },
  3: { ceiling: "R-49", wall: "R-20, or R-13 + R-5 board", floor: "R-19", basement: "R-5 board or R-13 cavity", slab: "R-10, 2 ft deep", crawl: "R-5 board or R-13 cavity" },
  4: { ceiling: "R-60", wall: "R-30, or R-20 + R-5 board, or R-13 + R-10 board", floor: "R-19", basement: "R-10 board or R-13 cavity", slab: "R-10, 4 ft deep", crawl: "R-10 board or R-13 cavity" },
  5: { ceiling: "R-60", wall: "R-30, or R-20 + R-5 board, or R-13 + R-10 board", floor: "R-30", basement: "R-15 board, R-19 cavity, or R-13 + R-5 board", slab: "R-10, 4 ft deep", crawl: "R-15 board, R-19 cavity, or R-13 + R-5 board" },
  6: { ceiling: "R-60", wall: "R-30, or R-20 + R-5 board, or R-13 + R-10 board", floor: "R-30", basement: "R-15 board, R-19 cavity, or R-13 + R-5 board", slab: "R-10, 4 ft deep", crawl: "R-15 board, R-19 cavity, or R-13 + R-5 board" },
  7: { ceiling: "R-60", wall: "R-30, or R-20 + R-5 board, or R-13 + R-10 board", floor: "R-38", basement: "R-15 board, R-19 cavity, or R-13 + R-5 board", slab: "R-10, 4 ft deep", crawl: "R-15 board, R-19 cavity, or R-13 + R-5 board" },
  8: { ceiling: "R-60", wall: "R-30, or R-20 + R-5 board, or R-13 + R-10 board", floor: "R-38", basement: "R-15 board, R-19 cavity, or R-13 + R-5 board", slab: "R-10, 4 ft deep", crawl: "R-15 board, R-19 cavity, or R-13 + R-5 board" },
};

export const INSULATION_SOURCE = {
  label: "2021 IECC Table R402.1.3, as summarized by Pacific Northwest National Laboratory",
  url: "https://basc.pnnl.gov/information/2009-2021-iecc-and-irc-minimum-insulation-requirements-new-homes",
};
