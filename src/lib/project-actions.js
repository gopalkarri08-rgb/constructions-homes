"use server";

import { redirect } from "next/navigation";
import { isStageSlug } from "@/data/stages-public";
import {
  ADDITION_TYPES,
  BUDGETS,
  BUILD_TYPES,
  SCOPES,
  CLIMATE_ZONES,
  FOUNDATIONS,
  STORIES,
  US_STATES,
} from "@/lib/project-options";
import { safeNext } from "@/lib/safe-next";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { lookupZip } from "@/lib/zip-lookup";
import { coastalFor } from "@/data/coastal-counties";

function text(formData, key, max) {
  return String(formData.get(key) || "")
    .trim()
    .slice(0, max);
}

function optionalInt(raw, min, max) {
  const value = String(raw || "").trim().replace(/[$,\s]/g, "");
  if (!value) return { value: null };
  if (!/^\d+$/.test(value)) return { error: "Use a whole number, or leave it blank." };
  const amount = Number(value);
  if (amount < min || amount > max) return { error: "That number is outside the range we can save." };
  return { value: amount };
}

function readProject(formData) {
  const name = text(formData, "name", 80);
  const city = text(formData, "city", 60);
  const state = text(formData, "state", 40);
  const stories = text(formData, "stories", 8);
  const foundation = text(formData, "foundation_type", 20);
  const climate = text(formData, "climate_zone", 8);
  const constructionType = text(formData, "construction_type", 32);
  const budgetPreference = text(formData, "budget_preference", 20);
  const stage = text(formData, "current_stage_slug", 80);

  if (name.length < 2) return { error: "Give the house a short name." };
  if (city.length < 2) return { error: "Add the city." };
  if (!US_STATES.includes(state)) return { error: "Choose the state." };
  if (!STORIES.some((item) => item.id === stories)) return { error: "Choose how many stories." };
  if (!FOUNDATIONS.some((item) => item.id === foundation)) return { error: "Choose a foundation type." };
  if (climate && !CLIMATE_ZONES.includes(climate)) return { error: "Choose a climate zone, or leave it blank." };
  if (!BUILD_TYPES.some((item) => item.id === constructionType)) {
    return { error: "Choose the kind of project." };
  }
  if (!BUDGETS.some((item) => item.id === budgetPreference)) {
    return { error: "Choose Economy, Standard, or Premium." };
  }
  if (stage && !isStageSlug(stage)) return { error: "Choose a stage from the list." };

  const isNew = constructionType === "new_custom" || constructionType === "production";
  const size = optionalInt(formData.get("home_size_sqft"), isNew ? 200 : 20, 20000);
  if (size.error) return { error: isNew ? "Home size should be between 200 and 20,000 sq ft, or blank." : "Size should be between 20 and 20,000 sq ft, or blank." };
  const year = optionalInt(formData.get("year_built"), 1700, new Date().getFullYear());
  if (year.error) return { error: "Year built should be a 4-digit year, or blank." };
  const scope = isNew || constructionType === "addition" ? [] : formData.getAll("scope").map(String).filter((id) => SCOPES.some((s) => s.id === id));
  const additionType = constructionType === "addition" ? text(formData, "addition_type", 20) : "";
  if (additionType && !ADDITION_TYPES.some((t) => t.id === additionType)) return { error: "Choose the kind of addition." };
  const occupiedRaw = formData.get("occupied");
  const budget = optionalInt(formData.get("budget_usd"), 10000, 20000000);
  if (budget.error) return { error: "Budget should be between $10,000 and $20 million, or blank." };

  return {
    value: {
      name,
      city,
      state,
      stories,
      foundation_type: foundation,
      climate_zone: climate || null,
      home_size_sqft: size.value,
      construction_type: constructionType,
      current_stage_slug: stage || null,
      budget_preference: budgetPreference,
      budget_usd: budget.value,
      coastal: formData.get("coastal") === "yes" ? true : formData.get("coastal") === "no" ? false : null,
      year_built: isNew ? null : year.value,
      scope: [...new Set(scope)],
      addition_type: additionType || null,
      occupied: isNew ? null : occupiedRaw === "yes" ? true : occupiedRaw === "no" ? false : null,
    },
  };
}

export async function saveProject(_prev, formData) {
  // React resets the form after an action, so send what was typed back with any error.
  const values = {};
  for (const [key, value] of formData.entries()) if (typeof value === "string" && !key.startsWith("$")) values[key] = value;
  values.scope = formData.getAll("scope").map(String);
  const fail = (message) => ({ error: message, values });

  if (!isSupabaseConfigured()) {
    return fail("Accounts are not connected yet, so the house cannot be saved.");
  }

  const viewer = await getViewer();
  if (!viewer.user) return fail("Log in to save the house.");

  const parsed = readProject(formData);
  if (parsed.error) return fail(parsed.error);

  // ZIP code: look up the county, then take the climate and radon zones from it.
  const zip = text(formData, "zip", 10);
  if (zip && !/^\d{5}$/.test(zip)) return fail("Use the 5-digit ZIP code, or leave it blank.");
  const place = { zip: zip || null, county_fips: null, county_name: null, radon_zone: null, seismic_sdc: null, wildfire_risk: null };
  if (zip) {
    const found = await lookupZip(zip);
    if (found?.state && found.state !== parsed.value.state) {
      return fail(`ZIP ${zip} is in ${found.state}. Choose ${found.state}, or check the ZIP.`);
    }
    if (found?.countyFips) {
      place.county_fips = found.countyFips;
      place.county_name = found.countyName;
      place.radon_zone = found.radonZone;
      place.wildfire_risk = found.wildfireRisk;
      if (found.climateZone) parsed.value.climate_zone = String(found.climateZone);
      // Coastal hurricane rules: answered from the county where we can.
      const coastal = coastalFor(parsed.value.state, found.countyName);
      if (coastal !== null) parsed.value.coastal = coastal;
    }
    if (found?.seismicSdc) place.seismic_sdc = found.seismicSdc;
  }

  const supabase = await createClient();
  // Stages the owner switched on or off belong to the old scope; start fresh when it changes.
  const { data: before } = await supabase.from("projects").select("construction_type, scope, addition_type").eq("user_id", viewer.user.id).maybeSingle();
  const sameScope =
    before &&
    before.construction_type === parsed.value.construction_type &&
    (before.addition_type || null) === parsed.value.addition_type &&
    [...(before.scope || [])].sort().join(",") === [...parsed.value.scope].sort().join(",");
  if (!sameScope) parsed.value.stage_overrides = {};
  const { error } = await supabase.from("projects").upsert(
    {
      ...parsed.value,
      ...place,
      user_id: viewer.user.id,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    if (/relation|schema cache|does not exist|column|42P01|42703|PGRST204|PGRST205/i.test(`${error.message || ""} ${error.code || ""}`)) {
      return fail("Saving a house is not ready yet. The US house fields still need to be migrated.");
    }
    return fail("Could not save the house. Check the details and try again.");
  }

  redirect(safeNext(formData.get("next")));
}
