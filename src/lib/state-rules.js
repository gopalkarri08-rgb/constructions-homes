import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

let memo = { at: 0, rows: null };

/** Building and energy code notes for every state, cached for an hour per server instance. */
export async function allStateRules() {
  if (memo.rows && Date.now() - memo.at < 60 * 60 * 1000) return memo.rows;
  const admin = createAdminClient();
  if (!admin) return {};
  const { data } = await admin.from("state_rules").select("state, residential_code, energy_code, climate_zones, notes, source_url");
  const rows = Object.fromEntries((data ?? []).map((row) => [row.state, row]));
  memo = { at: Date.now(), rows };
  return rows;
}

export async function stateRules(state) {
  return (await allStateRules())[state] || null;
}
