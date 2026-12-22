/** Limits for the free checklist form, so a bot cannot use it to send our emails to strangers. */
const WINDOW = 10 * 60 * 1000;
const PER_VISITOR = 5;
const HOUR = 60 * 60 * 1000;
export const LEADS_PER_HOUR = 20;
export const LEADS_PER_DAY = 60;

const hits = new Map();

/** True while this address has sent fewer than 5 forms in 10 minutes. Counted per server instance. */
export function visitorAllowed(ip, now = Date.now()) {
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= PER_VISITOR) return false;
  if (hits.size > 5000) hits.clear();
  hits.set(ip, [...recent, now]);
  return true;
}

/** True when the last day's sign-ups look like a flood. Takes the created_at values of those leads. */
export function tooManyLeads(createdAt, now = Date.now()) {
  const lastHour = createdAt.filter((value) => now - new Date(value).getTime() < HOUR).length;
  return lastHour >= LEADS_PER_HOUR || createdAt.length >= LEADS_PER_DAY;
}
