import "server-only";
import { countyClimate } from "@/data/county-zones";
import { countyRisk } from "@/data/county-risk";

/**
 * ZIP code → place, county, climate zone and radon zone.
 * 1. Zippopotam.us gives the ZIP's place name, state and centre point.
 * 2. The Census Bureau geocoder (or the FCC Census Area API) turns that point into a county.
 * 3. The bundled county table gives the 2021 IECC climate zone and EPA radon zone.
 * A ZIP that straddles a county line resolves to the county at its centre point.
 * Returns null when the ZIP is unknown or a service does not answer in time.
 */
const TIMEOUT_MS = 5000;

async function getJson(url) {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { accept: "application/json", "user-agent": "constructions.homes (house setup)" },
      cache: "no-store",
    });
    if (!response.ok) {
      console.warn("zip lookup: HTTP", response.status, new URL(url).host);
      return null;
    }
    return await response.json();
  } catch (error) {
    console.warn("zip lookup: request failed", new URL(url).host, error?.message);
    return null;
  }
}

/**
 * County for a point: the Census Bureau geocoder, then the FCC Census Area API as a fallback.
 * (The FCC API refuses some cloud hosts, so it is second.)
 */
async function countyAt(lat, lon) {
  const census = await getJson(
    `https://geocoding.geo.census.gov/geocoder/geographies/coordinates?x=${lon}&y=${lat}&benchmark=Public_AR_Current&vintage=Current_Current&layers=Counties&format=json`,
  );
  const county = census?.result?.geographies?.Counties?.[0];
  if (county?.GEOID) return { fips: county.GEOID, name: county.NAME || null };
  const fcc = await getJson(`https://geo.fcc.gov/api/census/area?lat=${lat}&lon=${lon}&format=json`);
  const hit = fcc?.results?.[0];
  if (hit?.county_fips) return { fips: hit.county_fips, name: hit.county_name || null };
  return null;
}

/**
 * IRC seismic design category from the USGS design-maps service (ASCE 7-16, site class D,
 * risk category II), using the short-period value SDS and IRC Table R301.2.2.1.1.
 */
async function seismicCategory(lat, lon) {
  const data = await getJson(
    `https://earthquake.usgs.gov/ws/designmaps/asce7-16.json?latitude=${lat}&longitude=${lon}&riskCategory=II&siteClass=D&title=house`,
  );
  const sds = Number(data?.response?.data?.sds);
  if (!Number.isFinite(sds)) return null;
  if (sds <= 0.17) return "A";
  if (sds <= 0.33) return "B";
  if (sds <= 0.5) return "C";
  if (sds <= 0.67) return "D0";
  if (sds <= 0.83) return "D1";
  if (sds <= 1.25) return "D2";
  return "E";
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
      seismicSdc: null,
      wildfireRisk: null,
    };
    const county = await countyAt(lat, lon);
    if (county) {
      result.countyFips = county.fips;
      result.countyName = county.name;
      const climate = countyClimate(county.fips);
      if (climate) {
        result.climateZone = climate.zone;
        result.moisture = climate.moisture;
        result.radonZone = climate.radon;
      }
      const risk = countyRisk(county.fips);
      if (risk) result.wildfireRisk = risk.wildfire;
    }
    result.seismicSdc = await seismicCategory(lat, lon);
    return result;
  } catch (error) {
    console.error("zip lookup failed", zip, error?.message);
    return null;
  }
}
