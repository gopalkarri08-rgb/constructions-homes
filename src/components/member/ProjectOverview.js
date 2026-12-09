import Link from "next/link";
import { AlertTriangle, CalendarDays, CheckCircle2 } from "lucide-react";
import { card } from "@/components/ui";

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value || 0);
}
function nice(iso) {
  return iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }) : "";
}

function Tile({ label, value, hint, href, tone }) {
  const body = (
    <>
      <p className="text-xs text-cream-dim">{label}</p>
      <p className={`mt-1 font-display text-2xl font-bold tabular-nums ${tone === "warn" ? "text-[#b45309]" : "text-cream"}`}>{value}</p>
      {hint ? <p className="mt-0.5 text-xs leading-5 text-cream-dim">{hint}</p> : null}
    </>
  );
  return href ? (
    <Link href={href} className={`${card} block p-4 hover:border-gold/50`}>
      {body}
    </Link>
  ) : (
    <div className={`${card} p-4`}>{body}</div>
  );
}

/**
 * The whole project on one screen: progress, money, what is due and what needs attention.
 * data comes from the dashboard page (draws, change orders, selections, schedule, inspections).
 */
export default function ProjectOverview({ data }) {
  const { checksDone, checksTotal, budget, paid, toPay, changes, overage, attention, upcoming, behindDays } = data;
  const projected = budget ? budget + changes.approved + Math.max(overage, 0) : null;
  return (
    <section aria-labelledby="overview-title" className="space-y-4">
      <h2 id="overview-title" className="font-display text-xl font-bold text-cream">Your project at a glance</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile
          label="Checks done"
          value={`${checksDone}/${checksTotal}`}
          hint={behindDays > 0 ? `Schedule: ${behindDays} days behind` : behindDays === 0 ? "Schedule: on time" : `${checksTotal ? Math.round((checksDone / checksTotal) * 100) : 0}% of your checks`}
          href="/schedule"
          tone={behindDays > 0 ? "warn" : null}
        />
        <Tile label="Paid so far" value={usd(paid)} hint={toPay ? `${usd(toPay)} still to pay` : paid ? "Nothing left to pay on record" : "Add payments to track them"} href="/payments" />
        <Tile
          label="Changes and upgrades"
          value={usd(changes.approved + Math.max(overage, 0))}
          hint={`${usd(changes.approved)} approved changes${overage > 0 ? ` + ${usd(overage)} over allowances` : ""}${changes.proposed ? ` · ${usd(changes.proposed)} proposed` : ""}`}
          href="/changes"
          tone={changes.approved + Math.max(overage, 0) > 0 ? "warn" : null}
        />
        <Tile
          label="Projected total"
          value={projected ? usd(projected) : "—"}
          hint={projected ? `Budget ${usd(budget)} plus changes and overages` : "Add your budget to see this"}
          href={projected ? "/changes" : "/project"}
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className={`${card} p-5`}>
          <p className="flex items-center gap-2 font-semibold text-cream">
            <AlertTriangle className="h-4 w-4 text-[#b45309]" aria-hidden /> Needs your attention
          </p>
          {attention.length ? (
            <ul className="mt-3 space-y-2">
              {attention.slice(0, 6).map((entry) => (
                <li key={entry.text}>
                  <Link href={entry.href} className="block rounded-md px-2 py-1.5 text-sm leading-6 text-cream hover:bg-panel">
                    {entry.text}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 flex items-center gap-2 text-sm text-cream-dim">
              <CheckCircle2 className="h-4 w-4 text-[#15803d]" aria-hidden /> Nothing urgent right now.
            </p>
          )}
        </div>
        <div className={`${card} p-5`}>
          <p className="flex items-center gap-2 font-semibold text-cream">
            <CalendarDays className="h-4 w-4 text-gold" aria-hidden /> Coming up
          </p>
          {upcoming.length ? (
            <ul className="mt-3 space-y-2">
              {upcoming.slice(0, 6).map((entry) => (
                <li key={entry.text}>
                  <Link href={entry.href} className="flex gap-3 rounded-md px-2 py-1.5 text-sm leading-6 hover:bg-panel">
                    <span className="w-14 shrink-0 font-semibold tabular-nums text-gold">{entry.date ? nice(entry.date) : "Next"}</span>
                    <span className="text-cream">{entry.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-cream-dim">
              Add payments, inspections, selections and schedule dates, and the next ones show here.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
