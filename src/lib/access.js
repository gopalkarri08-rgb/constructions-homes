/** Stages any signed-in user can open without a plan. Framing is the free sample. */
export const FREE_STAGE_SLUGS = ["framing"];

export function isFreeStage(slug) {
  return FREE_STAGE_SLUGS.includes(slug);
}

/**
 * Pure access rules. A cancelled monthly plan still covers the stage until expires_at.
 * An active plan with no expiry is treated as open, so a missing date does not lock a paying member out.
 */
export function membershipCoversStage(memberships, slug, now = new Date()) {
  if (isFreeStage(slug)) return true;
  return (memberships ?? []).some((membership) => {
    if (!coversPlan(membership, slug)) return false;
    return isLive(membership, now);
  });
}

/** True when the user has any live paid plan. Paid-only features (the assistant) use this. */
export function hasPaidAccess(memberships, now = new Date()) {
  return (memberships ?? []).some((membership) => isLive(membership, now));
}

function isLive(membership, now) {
  const expiry = membership.expires_at ? new Date(membership.expires_at) : null;

  const expiryKnown = expiry && !Number.isNaN(expiry.getTime());
  if (membership.status === "active") {
    return !expiryKnown || expiry.getTime() > now.getTime();
  }
  if (membership.status === "cancelled") {
    return expiryKnown && expiry.getTime() > now.getTime();
  }
  return false;
}

function coversPlan(membership, slug) {
  // One stage opens its own stage; every other plan opens all stages.
  if (membership.plan === "stage") return membership.stage_slug === slug;
  return true;
}

const PLAN_NAMES = {
  full_pass: "All stages",
  addition: "Addition pass (older plan)",
  renovation: "Renovation pass (older plan)",
  buyer: "Buying-from-a-builder pass (older plan)",
  extension: "Extra month",
  monthly: "Monthly (older plan)",
  stage: "One stage",
};

export function planName(plan) {
  return PLAN_NAMES[plan] || "Membership";
}
