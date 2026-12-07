import "server-only";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export {
  ADDITION_TYPES,
  BUDGETS,
  SCOPES,
  BUILD_TYPES,
  CLIMATE_ZONES,
  FOUNDATIONS,
  STORIES,
  US_STATES,
  budgetLabel,
  buildTypeLabel,
  formatUsd,
  foundationLabel,
  projectLine,
} from "@/lib/project-options";

export async function getProject(userId) {
  if (!userId || !isSupabaseConfigured()) return { ready: false, project: null };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, name, city, state, home_size_sqft, stories, foundation_type, climate_zone, construction_type, current_stage_slug, budget_preference, budget_usd, coastal, zip, county_fips, county_name, radon_zone, seismic_sdc, wildfire_risk, builder_check, move_in_date, year_built, scope, occupied, addition_type, stage_overrides",
    )
    .eq("user_id", userId)
    .maybeSingle();
  if (error) return { ready: false, project: null };
  return { ready: true, project: data };
}
