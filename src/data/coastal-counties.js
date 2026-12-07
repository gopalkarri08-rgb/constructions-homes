import "server-only";

/**
 * Counties where hurricane (windstorm) construction rules usually apply, for states whose
 * hurricane rules are coastal rather than statewide. Florida and Hawaii are statewide and
 * are handled in lib/build-profile.
 *
 * Sources: Texas TDI/TWIA first-tier coastal counties; Mississippi Code 17-2-1 (wind and
 * flood mitigation counties); North Carolina's 20 CAMA coastal counties; the open-coast
 * counties and parishes of the other states. "partial" counties are only partly in the
 * coastal wind area, so the owner is still asked.
 * Names match the Census geocoder's county NAME without "County", "Parish" or "city".
 */
export const COASTAL = {
  Texas: ["Aransas", "Brazoria", "Calhoun", "Cameron", "Chambers", "Galveston", "Jefferson", "Kenedy", "Kleberg", "Matagorda", "Nueces", "Refugio", "San Patricio", "Willacy"],
  Louisiana: ["Cameron", "Vermilion", "Iberia", "St. Mary", "Terrebonne", "Lafourche", "Jefferson", "Plaquemines", "St. Bernard", "Orleans", "St. Tammany"],
  Mississippi: ["Hancock", "Harrison", "Jackson", "Pearl River", "Stone", "George"],
  Alabama: ["Baldwin", "Mobile"],
  Georgia: ["Chatham", "Bryan", "Liberty", "McIntosh", "Glynn", "Camden"],
  "South Carolina": ["Horry", "Georgetown", "Charleston", "Colleton", "Beaufort", "Jasper"],
  "North Carolina": ["Beaufort", "Bertie", "Brunswick", "Camden", "Carteret", "Chowan", "Craven", "Currituck", "Dare", "Gates", "Hertford", "Hyde", "New Hanover", "Onslow", "Pamlico", "Pasquotank", "Pender", "Perquimans", "Tyrrell", "Washington"],
  Virginia: ["Virginia Beach", "Norfolk", "Chesapeake", "Portsmouth", "Hampton", "Newport News", "Poquoson", "Accomack", "Northampton", "Mathews", "Gloucester", "York"],
};

export const PARTLY_COASTAL = {
  Texas: ["Harris", "Victoria", "Orange", "Liberty"],
  Louisiana: ["Calcasieu", "St. Charles", "St. John the Baptist", "Tangipahoa", "Assumption", "St. Martin"],
  "South Carolina": ["Berkeley", "Dorchester"],
  Georgia: ["Effingham", "Long", "Brantley", "Charlton", "Wayne"],
  Virginia: ["James City", "Isle of Wight", "Suffolk", "Lancaster", "Northumberland", "Middlesex"],
};

function bare(name) {
  return String(name || "")
    .replace(/\s+(County|Parish|city|City and Borough|Borough|Census Area)$/i, "")
    .trim()
    .toLowerCase();
}

/** true: coastal wind rules usually apply. false: inland. null: partly coastal or unknown. */
export function coastalFor(state, countyName) {
  if (!COASTAL[state] && !PARTLY_COASTAL[state]) return null;
  const name = bare(countyName);
  if (!name) return null;
  if ((PARTLY_COASTAL[state] || []).some((county) => county.toLowerCase() === name)) return null;
  return (COASTAL[state] || []).some((county) => county.toLowerCase() === name);
}
