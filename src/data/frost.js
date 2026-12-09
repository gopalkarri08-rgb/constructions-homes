/**
 * Frost depth: the one source for the stage "Key numbers", the footing guide and the assistant.
 * Typical ranges by IECC climate zone; the building department publishes the exact depth.
 * States that set the depth in their code are listed separately.
 */
export const FROST_BY_ZONE = {
  1: { range: "12 in", note: "frost is rare; 12 in is the code minimum" },
  2: { range: "12 in", note: "frost is rare; 12 in is the code minimum" },
  3: { range: "12–18 in", note: "typical" },
  4: { range: "18–30 in", note: "typical" },
  5: { range: "30–42 in", note: "typical" },
  6: { range: "42–60 in", note: "typical" },
  7: { range: "48–72 in", note: "typical" },
  8: { range: "60 in or more", note: "typical" },
};

export const STATE_FROST = {
  Minnesota: "42 in in southern Minnesota, 60 in in the north (Minnesota Residential Code)",
};

export function frostDepthFor({ state, zone, zones } = {}) {
  if (state && STATE_FROST[state]) return STATE_FROST[state];
  if (zone && FROST_BY_ZONE[zone]) return `${FROST_BY_ZONE[zone].range}, ${FROST_BY_ZONE[zone].note}`;
  if (zones?.length) {
    const low = FROST_BY_ZONE[Math.min(...zones)].range;
    const high = FROST_BY_ZONE[Math.max(...zones)].range;
    return low === high ? `${low} across ${state}` : `${low} to ${high} across ${state}`;
  }
  return "At least 12 in everywhere; about 30–42 in in zone 5 and 42–72 in in zones 6–7";
}

/** One line the assistant can use for any place the owner asks about. */
export const FROST_REFERENCE =
  "Frost depth reference (typical; the local building department sets the exact number): zones 1–2: 12 in; zone 3: 12–18 in; zone 4: 18–30 in; zone 5: 30–42 in; zone 6: 42–60 in; zone 7: 48–72 in; zone 8: 60 in or more. Minnesota's code sets 42 in in the south and 60 in in the north. Footings are always at least 12 in below undisturbed ground (IRC R403.1.4).";
