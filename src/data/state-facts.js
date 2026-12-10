import "server-only";
import { COUNTY_ZONES } from "@/data/county-zones";
import { COASTAL } from "@/data/coastal-counties";
import { US_STATES } from "@/lib/project-options";

/** Two-digit state FIPS codes (US Census). */
export const STATE_FIPS = {
  Alabama: "01", Alaska: "02", Arizona: "04", Arkansas: "05", California: "06", Colorado: "08", Connecticut: "09",
  Delaware: "10", "District of Columbia": "11", Florida: "12", Georgia: "13", Hawaii: "15", Idaho: "16", Illinois: "17",
  Indiana: "18", Iowa: "19", Kansas: "20", Kentucky: "21", Louisiana: "22", Maine: "23", Maryland: "24",
  Massachusetts: "25", Michigan: "26", Minnesota: "27", Mississippi: "28", Missouri: "29", Montana: "30", Nebraska: "31",
  Nevada: "32", "New Hampshire": "33", "New Jersey": "34", "New Mexico": "35", "New York": "36", "North Carolina": "37",
  "North Dakota": "38", Ohio: "39", Oklahoma: "40", Oregon: "41", Pennsylvania: "42", "Rhode Island": "44",
  "South Carolina": "45", "South Dakota": "46", Tennessee: "47", Texas: "48", Utah: "49", Vermont: "50", Virginia: "51",
  Washington: "53", "West Virginia": "54", Wisconsin: "55", Wyoming: "56",
};

export function stateSlug(name) {
  return String(name).toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
}

export function stateFromSlug(slug) {
  return US_STATES.find((name) => stateSlug(name) === slug) || null;
}

/**
 * Counts from the county tables: how many counties fall in each climate zone and EPA radon zone.
 * County-equivalents (parishes, boroughs, independent cities) count as counties.
 */
export function stateCountyStats(state) {
  const prefix = STATE_FIPS[state];
  const zones = {};
  const radon = { 1: 0, 2: 0, 3: 0 };
  let counties = 0;
  let radonKnown = 0;
  for (const [fips, raw] of Object.entries(COUNTY_ZONES)) {
    if (!fips.startsWith(prefix)) continue;
    const match = /^(\d)([ABC]?)(\d?)$/.exec(raw);
    if (!match) continue;
    counties += 1;
    zones[match[1]] = (zones[match[1]] || 0) + 1;
    if (match[3]) {
      radon[match[3]] += 1;
      radonKnown += 1;
    }
  }
  const zoneList = Object.keys(zones).map(Number).sort((a, b) => a - b);
  return { counties, zones, zoneList, radon, radonKnown, coastalCounties: COASTAL[state] || [] };
}
