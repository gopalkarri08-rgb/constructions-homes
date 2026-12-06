import "server-only";
import { countyClimate } from "@/data/county-zones";

/**
 * ZIP code → place, county, climate zone and radon zone.
 * 1. Zippopotam.us gives the ZIP's place name, state and centre point.
 * 2. The FCC Census Area API turns that point into a county (FIPS code and name).
 * 3. The bundled county table gives the 2021 IECC climate zone and EPA radon zone.
 * A ZIP that straddles a county line resolves to the county at its centre point.
 * Returns null when the ZIP is unknown or a service does not answer in time.
 */
const TIMEOUT_MS = 5000;

async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { accept: "application/json" } });
  if (!response.ok) return null;
  return response.json().catch(() => null);
}

export async function lookupZip(zip) {
  if (!/^\d{5}$/.test(zip || "")) return null;
  try {
    const place = await getJson(`https://api.zippopotam.us/us/${zip}`);
    const first = place?.places?.[0];
    if (!first) return null;
    const lat = Number(first.latitude);
    const lon = Number(first.longitude);
    const result = {
      zip,
      city: first["place name"] || "",
      state: first.state || "",
      lat,
      lon,
      countyFips: null,
      countyName: null,
      climateZone: null,
      moisture: null,
      radonZone: null,
    };
    const area = await getJson(`https://geo.fcc.gov/api/census/area?lat=${lat}&lon=${lon}&format=json`);
    const county = area?.results?.[0];
    if (county?.county_fips) {
      result.countyFips = county.county_fips;
      result.countyName = county.county_name || null;
      const climate = countyClimate(county.county_fips);
      if (climate) {
        result.climateZone = climate.zone;
        result.moisture = climate.moisture;
        result.radonZone = climate.radon;
      }
    }
    return result;
  } catch (error) {
    console.error("zip lookup failed", zip, error?.message);
    return null;
  }
}
