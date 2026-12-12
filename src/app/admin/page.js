import { notFound, redirect } from "next/navigation";
import Container from "@/components/Container";
import Link from "next/link";
import TestEmailButton from "@/components/member/TestEmailButton";
import ConfirmSubmit from "@/components/ConfirmSubmit";
import { closeReport } from "@/lib/admin-actions";
import { card, Eyebrow } from "@/components/ui";
import { isAdmin } from "@/lib/admin";
import { planName } from "@/lib/access";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

/** Rough cost per AI call in USD, for a quick view. Exact spend is in the Anthropic Console. */
const COST_PER_CALL = {
  "claude-haiku-5-5": 0.0006,
  "claude-sonnet-5-5": 0.017,
  "claude-opus-5-5": 0.035,
};
const DEFAULT_COST = { chat: 0.0006, photo: 0.017, second_opinion: 0.035, bid_compare: 0.15, contract_review: 0.15 };
const DAY = 24 * 60 * 60 * 1000;

function usd(value, digits = 0) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}
function day(value) {
  return value ? new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
}

function Stat({ label, value, hint }) {
  return (
    <div className={`${card} p-5`}>
      <p className="text-sm text-cream-dim">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{value}</p>
      {hint ? <p className="mt-1 text-xs text-cream-dim">{hint}</p> : null}
    </div>
  );
}

export default async function AdminPage() {
  const viewer = await getViewer();
  if (!viewer.user) redirect("/login?next=/admin");
  if (!isAdmin(viewer.user)) notFound();
  const admin = createAdminClient();
  if (!admin) {
    return <Container className="py-12"><p className="text-cream">Add SUPABASE_SERVICE_ROLE_KEY to use the admin page.</p></Container>;
  }

  const since30 = new Date(Date.now() - 30 * DAY).toISOString();
  const since7 = new Date(Date.now() - 7 * DAY).toISOString();
  const [users, memberships, payments, usage, leads, photos, bids, profiles7, profiles30, projects, contracts, reports, failedPhotos, failedBids, failedContracts] = await Promise.all([
    admin.auth.admin.listUsers({ page: 1, perPage: 200 }),
    admin.from("memberships").select("user_id, plan, stage_slug, status, expires_at, created_at"),
    admin.from("payments").select("event, amount, currency, plan, created_at").order("created_at", { ascending: false }).limit(500),
    admin.from("ai_usage").select("kind, model, created_at").gte("created_at", since30).limit(20000),
    admin.from("leads").select("email, source, created_at").order("created_at", { ascending: false }).limit(200),
    admin.from("photos").select("id", { count: "exact", head: true }),
    admin.from("bid_comparisons").select("id", { count: "exact", head: true }),
    admin.from("profiles").select("id", { count: "exact", head: true }).gte("created_at", since7),
    admin.from("profiles").select("id", { count: "exact", head: true }).gte("created_at", since30),
    admin.from("projects").select("construction_type, addition_type, scope, state"),
    admin.from("contract_reviews").select("id", { count: "exact", head: true }),
    admin.from("content_reports").select("id, user_id, stage_slug, item_slug, message, status, created_at").eq("status", "new").order("created_at", { ascending: false }).limit(50),
    admin.from("photos").select("id", { count: "exact", head: true }).eq("ai_status", "error").gte("created_at", since30),
    admin.from("bid_comparisons").select("id", { count: "exact", head: true }).eq("status", "error").gte("created_at", since30),
    admin.from("contract_reviews").select("id", { count: "exact", head: true }).eq("status", "error").gte("created_at", since30),
  ]);
  const projectRows = projects.data ?? [];
  const typeName = { new_custom: "New house", major_renovation: "Renovation", addition: "Addition", production: "Buying from a builder" };
  const byType = projectRows.reduce((acc, p) => ({ ...acc, [typeName[p.construction_type] || "Not set"]: (acc[typeName[p.construction_type] || "Not set"] || 0) + 1 }), {});
  const byState = Object.entries(projectRows.reduce((acc, p) => (p.state ? { ...acc, [p.state]: (acc[p.state] || 0) + 1 } : acc), {})).sort((a, b) => b[1] - a[1]);
  const scopeCount = Object.entries(projectRows.flatMap((p) => p.scope || []).reduce((acc, id) => ({ ...acc, [id]: (acc[id] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const failures = (failedPhotos.count ?? 0) + (failedBids.count ?? 0) + (failedContracts.count ?? 0);

  const userList = users.data?.users ?? [];
  const now = Date.now();
  const live = (memberships.data ?? []).filter(
    (m) => (m.status === "active" || m.status === "cancelled") && (!m.expires_at || new Date(m.expires_at).getTime() > now),
  );
  const payingUsers = new Set(live.map((m) => m.user_id));
  const byPlan = live.reduce((acc, m) => ({ ...acc, [m.plan]: (acc[m.plan] || 0) + 1 }), {});

  const captured = (payments.data ?? []).filter((p) => p.event === "payment.captured" || p.event === "subscription.charged");
  const revenue = captured.reduce((acc, p) => {
    const key = (p.currency || "USD").toUpperCase();
    acc[key] = (acc[key] || 0) + Number(p.amount || 0) / 100;
    return acc;
  }, {});
  const revenue30 = captured
    .filter((p) => p.created_at >= since30)
    .reduce((acc, p) => {
      const key = (p.currency || "USD").toUpperCase();
      acc[key] = (acc[key] || 0) + Number(p.amount || 0) / 100;
      return acc;
    }, {});

  const usageRows = usage.data ?? [];
  const usageByKind = usageRows.reduce((acc, row) => {
    const cost = COST_PER_CALL[row.model] ?? DEFAULT_COST[row.kind] ?? 0;
    acc[row.kind] = acc[row.kind] || { calls: 0, cost: 0 };
    acc[row.kind].calls += 1;
    acc[row.kind].cost += cost;
    return acc;
  }, {});
  const aiCost = Object.values(usageByKind).reduce((sum, row) => sum + row.cost, 0);
  const money = (obj) =>
    Object.entries(obj)
      .map(([cur, val]) => (cur === "USD" ? usd(val) : `${cur} ${val.toLocaleString("en-US", { maximumFractionDigits: 0 })}`))
      .join(" · ") || usd(0);

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Admin</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Business overview</h1>
      <p className="mt-2 text-sm text-cream-dim">Only visible to emails in ADMIN_EMAILS.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Link href="/admin/analytics" className="inline-flex h-10 items-center rounded-lg bg-gold px-4 text-sm font-semibold text-white">Analytics</Link>
        <Link href="/admin/funnel" className="inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-semibold text-cream">Visitors and funnel</Link>
        <Link href="/admin/codes" className="inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-semibold text-cream">Codes and partners</Link>
        <TestEmailButton />
        <form action="/admin/customers" className="flex gap-2">
          <input name="q" placeholder="Find a customer by email" className="h-10 w-64 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold" />
          <button type="submit" className="h-10 rounded-lg border border-line px-3 text-sm font-semibold text-cream">Find</button>
        </form>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Accounts" value={userList.length} hint={`${profiles7.count ?? 0} new this week · ${profiles30.count ?? 0} in 30 days`} />
        <Stat label="Paying members" value={payingUsers.size} hint={Object.entries(byPlan).map(([plan, n]) => `${planName(plan)}: ${n}`).join(" · ") || "None yet"} />
        <Stat label="Revenue, all time" value={money(revenue)} hint={`Last 30 days: ${money(revenue30)}`} />
        <Stat label="AI cost, last 30 days" value={usd(aiCost, 2)} hint="Estimate. Exact spend: Anthropic Console." />
      </section>

      <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Emails collected" value={leads.data?.length ?? 0} hint="From the Before-you-sign PDF form" />
        <Stat label="Photos uploaded" value={photos.count ?? 0} />
        <Stat label="Bid comparisons · contract reviews" value={`${bids.count ?? 0} · ${contracts.count ?? 0}`} />
        <Stat
          label="AI reviews that failed, 30 days"
          value={failures}
          hint={`Photos ${failedPhotos.count ?? 0} · bids ${failedBids.count ?? 0} · contracts ${failedContracts.count ?? 0}`}
        />
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className={`${card} p-5`}>
          <p className="text-sm text-cream-dim">Projects by type ({projectRows.length})</p>
          <ul className="mt-2 space-y-1 text-sm text-cream">
            {Object.entries(byType).map(([name, n]) => (
              <li key={name} className="flex justify-between gap-3"><span>{name}</span><span className="tabular-nums">{n}</span></li>
            ))}
            {!projectRows.length ? <li className="text-cream-dim">No houses yet.</li> : null}
          </ul>
        </div>
        <div className={`${card} p-5`}>
          <p className="text-sm text-cream-dim">Top states</p>
          <ul className="mt-2 space-y-1 text-sm text-cream">
            {byState.slice(0, 8).map(([name, n]) => (
              <li key={name} className="flex justify-between gap-3"><span>{name}</span><span className="tabular-nums">{n}</span></li>
            ))}
            {!byState.length ? <li className="text-cream-dim">None yet.</li> : null}
          </ul>
        </div>
        <div className={`${card} p-5`}>
          <p className="text-sm text-cream-dim">What renovations touch</p>
          <ul className="mt-2 space-y-1 text-sm text-cream">
            {scopeCount.slice(0, 8).map(([name, n]) => (
              <li key={name} className="flex justify-between gap-3"><span className="capitalize">{name}</span><span className="tabular-nums">{n}</span></li>
            ))}
            {!scopeCount.length ? <li className="text-cream-dim">No renovations yet.</li> : null}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-cream">Problems reported on checks</h2>
        <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-ink-soft text-sm">
          {(reports.data ?? []).map((report) => (
            <li key={report.id} className="px-3 py-3">
              <p className="text-xs text-cream-dim">
                {day(report.created_at)} · {report.stage_slug || "—"} / {report.item_slug || "—"}
              </p>
              <p className="mt-1 text-cream">{report.message}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <Link href={`/admin/customers?id=${report.user_id}`} className="text-xs font-semibold text-gold">See the customer</Link>
                <form action={closeReport}>
                  <input type="hidden" name="id" value={report.id} />
                  <ConfirmSubmit className="text-xs font-semibold text-cream-dim hover:text-cream">Mark handled</ConfirmSubmit>
                </form>
              </div>
            </li>
          ))}
          {reports.error ? <li className="px-3 py-3 text-cream-dim">The reports table is not set up on this database yet.</li> : !reports.data?.length ? <li className="px-3 py-3 text-cream-dim">No reports yet.</li> : null}
        </ul>
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-xl font-bold text-cream">AI usage, last 30 days</h2>
          <table className="mt-3 w-full overflow-hidden rounded-xl border border-line bg-ink-soft text-left text-sm">
            <thead className="bg-panel/60 text-cream-dim">
              <tr><th className="p-3 font-medium">Type</th><th className="p-3 font-medium">Calls</th><th className="p-3 font-medium">Est. cost</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {Object.entries(usageByKind).map(([kind, row]) => (
                <tr key={kind}><td className="p-3 text-cream">{kind.replace("_", " ")}</td><td className="p-3 tabular-nums text-cream">{row.calls}</td><td className="p-3 tabular-nums text-cream">{usd(row.cost, 2)}</td></tr>
              ))}
              {!Object.keys(usageByKind).length ? <tr><td colSpan={3} className="p-3 text-cream-dim">No AI calls yet.</td></tr> : null}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-cream">Recent payments</h2>
          <table className="mt-3 w-full overflow-hidden rounded-xl border border-line bg-ink-soft text-left text-sm">
            <thead className="bg-panel/60 text-cream-dim">
              <tr><th className="p-3 font-medium">Date</th><th className="p-3 font-medium">Plan</th><th className="p-3 font-medium">Amount</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {captured.slice(0, 10).map((p, i) => (
                <tr key={i}><td className="p-3 text-cream">{day(p.created_at)}</td><td className="p-3 text-cream-dim">{p.plan ? planName(p.plan) : "—"}</td><td className="p-3 tabular-nums text-cream">{(p.currency || "USD").toUpperCase()} {(Number(p.amount || 0) / 100).toLocaleString("en-US")}</td></tr>
              ))}
              {!captured.length ? <tr><td colSpan={3} className="p-3 text-cream-dim">No payments yet.</td></tr> : null}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-cream">Newest accounts <Link href="/admin/customers?q=@" className="ml-2 text-sm font-semibold text-gold">See all</Link></h2>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-ink-soft text-sm">
            {[...userList]
              .sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""))
              .slice(0, 15)
              .map((u) => (
                <li key={u.id}>
                  <Link href={`/admin/customers?id=${u.id}`} className="flex items-center justify-between gap-3 px-3 py-2 hover:bg-panel">
                    <span className="truncate text-cream">{u.email}</span>
                    <span className="shrink-0 text-xs text-cream-dim">{payingUsers.has(u.id) ? "Paid · " : ""}{day(u.created_at)}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-cream">Emails collected</h2>
          <ul className="mt-3 max-h-96 divide-y divide-line overflow-y-auto rounded-xl border border-line bg-ink-soft text-sm">
            {(leads.data ?? []).map((lead) => (
              <li key={`${lead.email}-${lead.source}`} className="flex items-center justify-between gap-3 px-3 py-2">
                <span className="truncate text-cream">{lead.email}</span>
                <span className="shrink-0 text-xs text-cream-dim">{day(lead.created_at)}</span>
              </li>
            ))}
            {!leads.data?.length ? <li className="px-3 py-2 text-cream-dim">None yet.</li> : null}
          </ul>
        </section>
      </div>
    </Container>
  );
}
