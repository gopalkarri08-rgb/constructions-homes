import "server-only";

/** Admins are listed by email in ADMIN_EMAILS (comma separated). */
export function isAdmin(user) {
  const list = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  return Boolean(user?.email && list.includes(user.email.toLowerCase()));
}
