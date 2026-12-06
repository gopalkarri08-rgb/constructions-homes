"use server";

import { redirect } from "next/navigation";
import { isStageSlug } from "@/data/stages-public";
import {
  BUDGETS,
  BUILD_TYPES,
  CLIMATE_ZONES,
  FOUNDATIONS,
  STORIES,
  US_STATES,
} from "@/lib/project-options";
import { safeNext } from "@/lib/safe-next";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

function text(formData, key, max) {
  return String(formData.get(key) || "")
    .trim()
    .slice(0, max);
}

function optionalInt(raw, min, max) {
  const value = String(raw || "").trim().replace(/,/g, "");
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

  const size = optionalInt(formData.get("home_size_sqft"), 200, 20000);
  if (size.error) return { error: "Home size should be between 200 and 20,000 sq ft, or blank." };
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
    },
  };
}

export async function saveProject(_prev, formData) {
  if (!isSupabaseConfigured()) {
    return { error: "Accounts are not connected yet, so the house cannot be saved." };
  }

  const viewer = await getViewer();
  if (!viewer.user) return { error: "Log in to save the house." };

  const parsed = readProject(formData);
  if (parsed.error) return { error: parsed.error };

  const supabase = await createClient();
  const { error } = await supabase.from("projects").upsert(
    {
      ...parsed.value,
      user_id: viewer.user.id,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    if (/relation|schema cache|does not exist|column|42P01|42703|PGRST204|PGRST205/i.test(`${error.message || ""} ${error.code || ""}`)) {
      return { error: "Saving a house is not ready yet. The US house fields still need to be migrated." };
    }
    return { error: "Could not save the house. Check the details and try again." };
  }

  redirect(safeNext(formData.get("next")));
}
