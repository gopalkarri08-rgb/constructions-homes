export const STORIES = [
  { id: "1", label: "1" },
  { id: "1.5", label: "1.5" },
  { id: "2", label: "2" },
  { id: "3", label: "3" },
];

export const FOUNDATIONS = [
  { id: "slab", label: "Slab-on-grade" },
  { id: "crawlspace", label: "Crawlspace" },
  { id: "basement", label: "Basement" },
];

export const CLIMATE_ZONES = ["1", "2", "3", "4", "5", "6", "7", "8"];

export const BUILD_TYPES = [
  { id: "new_custom", label: "New custom home" },
  { id: "addition", label: "Addition" },
  { id: "major_renovation", label: "Major renovation" },
  { id: "production", label: "Buying from a builder" },
];

/** What a renovation touches. Each one switches on the stages it affects (see lib/build-profile). */
export const SCOPES = [
  { id: "kitchen", label: "Kitchen" },
  { id: "bath", label: "Bathrooms" },
  { id: "walls", label: "Moving or removing walls" },
  { id: "basement", label: "Finishing the basement" },
  { id: "roof", label: "Roof" },
  { id: "windows", label: "Windows and doors" },
  { id: "exterior", label: "Siding and exterior" },
  { id: "electrical", label: "Electrical" },
  { id: "plumbing", label: "Plumbing" },
  { id: "hvac", label: "Heating and cooling" },
  { id: "insulation", label: "Insulation" },
  { id: "foundation", label: "Foundation or waterproofing" },
  { id: "whole", label: "Whole house" },
];

export const ADDITION_TYPES = [
  { id: "room", label: "Room or bump-out on the ground", hint: "New foundation joined to the house." },
  { id: "second_story", label: "Second story", hint: "Built on top of the existing house." },
  { id: "garage", label: "Garage conversion", hint: "Turning a garage into living space." },
  { id: "detached", label: "Detached unit (ADU)", hint: "A separate small house on the lot." },
];

export const BUDGETS = [
  { id: "economy", label: "Economy", hint: "Straightforward materials. Fewer finish upgrades." },
  { id: "standard", label: "Standard", hint: "The usual choice: the spec most homeowners go with." },
  { id: "premium", label: "Premium", hint: "Higher published grades where you want them." },
];

export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

export function budgetLabel(id) {
  return BUDGETS.find((item) => item.id === id)?.label || "";
}

export function buildTypeLabel(id) {
  return BUILD_TYPES.find((item) => item.id === id)?.label || "";
}

export function foundationLabel(id) {
  return FOUNDATIONS.find((item) => item.id === id)?.label || "";
}

export function projectLine(project) {
  if (!project?.city || !project?.stories || !project?.budget_preference) return "";
  const tier = budgetLabel(project.budget_preference);
  const stories = project.stories === "1" ? "1-story" : `${project.stories}-story`;
  if (project.construction_type === "production") {
    return `For your new home in ${project.city}, bought from a builder, ${tier} upgrades.`;
  }
  if (project.construction_type === "major_renovation") {
    const parts = scopeLabels(project.scope);
    const what = parts.length && !project.scope.includes("whole") ? `${parts.join(", ").toLowerCase()} renovation` : "renovation";
    return `For your ${what} in ${project.city}, ${tier} budget.`;
  }
  if (project.construction_type === "addition") {
    const kind = { room: "addition", second_story: "second-story addition", garage: "garage conversion", detached: "detached unit" }[project.addition_type] || "addition";
    const size = project.home_size_sqft ? `${Number(project.home_size_sqft).toLocaleString("en-US")} sq ft ` : "";
    return `For your ${size}${kind} in ${project.city}, ${tier} budget.`;
  }
  return `For your ${stories} home in ${project.city}, ${tier} budget.`;
}

export function scopeLabels(scope) {
  return (Array.isArray(scope) ? scope : []).map((id) => SCOPES.find((entry) => entry.id === id)?.label).filter(Boolean);
}

export function formatUsd(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
