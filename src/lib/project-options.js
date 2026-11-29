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
];

export const BUDGETS = [
  { id: "economy", label: "Economy", hint: "Straightforward materials. Fewer finish upgrades." },
  { id: "standard", label: "Standard", hint: "The spec most custom homes actually build." },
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
  return `For your ${stories} home in ${project.city}, ${tier} budget.`;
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
