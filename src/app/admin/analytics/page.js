import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Container from "@/components/Container";
import { card, Eyebrow } from "@/components/ui";
import { isAdmin } from "@/lib/admin";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { guides } from "@/content/guides";
import { posts } from "@/content/blog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Analytics", robots: { index: false, follow: false } };

const RANGES = [1, 7, 30, 90];

const money = (minor) =>
  `$${(Number(minor || 0) / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
const num = (n) => Number(n || 0).toLocaleString("en-US");

/** Change against the previous period of the same length. */
function Change({ now, before }) {
  if (before === undefined || before === null) return null;
  if (!before && !now) return <span className="text-xs text-cream-dim">no change</span>;
  if (!before) return <span className="text-xs text-cream-dim">new this period</span>;
  const diff = Math.round(((now - before) / before) * 100);
  return (
    <span className="text-xs text-cream-dim">
      {diff >= 0 ? "▲" : "▼"} {Math.abs(diff)}% vs previous
    </span>
  );
}

function Tile({ label, value, now, before, hint }) {
  return (
    <div className={`${card} p-4`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-cream-dim">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-cream">{value}</p>
      <div className="mt-1 min-h-4">
        {before !== undefined ? <Change now={now} before={before} /> : hint ? <span className="text-xs text-cream-dim">{hint}</span> : null}
      </div>
    </div>
  );
}

/** One series per chart, bars from a zero baseline, a native tooltip on every bar. */
function DailyBars({ title, rows, field, format = num }) {
  const max = Math.max(1, ...rows.map((r) => Number(r[field] || 0)));
  const total = rows.reduce((sum, r) => sum + Number(r[field] || 0), 0);
  const peak = rows.reduce((best, r) => (Number(r[field] || 0) > Number(best?.[field] || 0) ? r : best), null);
  return (
    <section className={`${card} p-5`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-semibold text-cream">{title}</h2>
        <span className="text-sm tabular-nums text-cream-dim">{format(total)} total</span>
      </div>
      <div className="mt-4 flex h-32 items-end gap-[2px] border-b border-line" role="img" aria-label={`${title}: ${format(total)} total`}>
        {rows.map((r) => {
          const v = Number(r[field] || 0);
          return (
            <div key={r.day} className="group relative flex h-full flex-1 items-end" title={`${r.day}: ${format(v)}`}>
              <div
                className="w-full rounded-t bg-gold/80 group-hover:bg-gold"
                style={{ height: v ? `${Math.max(3, (v / max) * 100)}%` : "0%" }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-cream-dim">
        <span>{rows[0]?.day.slice(5)}</span>
        {peak && Number(peak[field]) > 0 ? <span>Best day {peak.day.slice(5)}: {format(peak[field])}</span> : <span>No activity yet</span>}
        <span>{rows.at(-1)?.day.slice(5)}</span>
      </div>
    </section>
  );
}

function Table({ title, head, rows, empty = "Nothing yet in this period." }) {
  return (
    <section className={`${card} p-5`}>
      <h2 className="font-semibold text-cream">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-cream-dim">{empty}</p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-cream-dim">
              <tr>{head.map((h, i) => <th key={h} className={`py-1.5 font-medium ${i ? "text-right" : ""}`}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r} className="border-t border-line text-cream">
                  {row.map((cell, i) => (
                    <td key={i} className={`py-1.5 ${i ? "text-right tabular-nums" : "max-w-[20rem] truncate"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

const PLAN_LABELS = { stage: "One stage", full_pass: "All stages", extension: "Extra month", monthly: "Monthly" };
const AI_LABELS = { photo: "Photo reviews", second_opinion: "Photo second opinions", contract_review: "Contract reviews", bid_compare: "Bid comparisons", chat: "Questions asked" };

export default async function AnalyticsPage({ searchParams }) {
  const params = await searchParams;
  const days = RANGES.includes(Number(params.days)) ? Number(params.days) : 30;
  const includeMe = params.me === "1";
  const viewer = await getViewer();
  if (!viewer.user) redirect("/login?next=/admin/analytics");
  if (!isAdmin(viewer.user)) notFound();

  const adminEmails = (process.env.ADMIN_EMAILS || "").split(",").map((e) => e.trim()).filter(Boolean);
  const admin = createAdminClient();
  const { data: a, error } = admin
    ? await admin.rpc("admin_analytics", { p_days: days, p_exclude_emails: includeMe ? [] : adminEmails })
    : { data: null, error: { message: "Service key missing." } };
  if (!a) {
    return (
      <Container className="py-12">
        <p className="text-cream">Could not load analytics. {error?.message}</p>
      </Container>
    );
  }

  const titles = new Map([
    ...guides.map((g) => [`/guides/${g.slug}`, g.title]),
    ...posts.map((p) => [`/blog/${p.slug}`, p.title]),
  ]);
  const p = a.period;
  const prev = a.previous;
  const all = a.all_time;
  const reads = Number(p.blog_reads) + Number(p.guide_reads);
  const conversion = p.visitors ? `${((p.signups / p.visitors) * 100).toFixed(1)}%` : "—";
  const since = all.tracking_since ? new Date(all.tracking_since).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : null;
  const href = (d, me = includeMe) => `/admin/analytics?days=${d}${me ? "&me=1" : ""}`;

  return (
    <Container className="py-10">
      <Link href="/admin" className="text-sm text-cream-dim hover:text-cream">← Business overview</Link>
      <Eyebrow className="mt-4">Admin</Eyebrow>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold text-cream">Analytics</h1>
        <nav className="flex flex-wrap gap-2 text-sm" aria-label="Time range">
          {RANGES.map((d) => (
            <Link key={d} href={href(d)} className={`rounded-lg border px-3 py-1.5 ${d === days ? "border-gold text-gold" : "border-line text-cream-dim"}`}>
              {d === 1 ? "24 hours" : `${d} days`}
            </Link>
          ))}
          <Link href={href(days, !includeMe)} className="rounded-lg border border-line px-3 py-1.5 text-cream-dim">
            {includeMe ? "Hide my own visits" : "Include my own visits"}
          </Link>
        </nav>
      </div>
      <p className="mt-2 text-sm text-cream-dim">
        Counted on this site only, without ad trackers{since ? `, since ${since}` : ""}.{" "}
        {includeMe ? "Your own visits and account are included." : "Your own account and the browsers you've signed in on are left out."}{" "}
        {num(p.anonymous_views)} page views came from browsers that ask not to be tracked; they're counted in page views but not as visitors.
      </p>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-cream-dim">
        {days === 1 ? "Last 24 hours" : `Last ${days} days`}
      </h2>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile label="Visitors" value={num(p.visitors)} now={p.visitors} before={prev.visitors} />
        <Tile label="Page views" value={num(p.pageviews)} now={p.pageviews} before={prev.pageviews} />
        <Tile label="Article reads" value={num(reads)} now={reads} before={prev.article_reads} />
        <Tile label="New accounts" value={num(p.signups)} now={p.signups} before={prev.signups} />
        <Tile label="Revenue" value={money(p.revenue_minor)} now={p.revenue_minor} before={prev.revenue_minor} />
        <Tile label="Paid orders" value={num(p.paid_orders)} hint={`${num(p.checkouts_started)} checkouts started`} />
        <Tile label="Visitor to account" value={conversion} hint="Share of visitors who signed up" />
        <Tile label="Email leads" value={num(p.leads)} hint={`${num(p.pdf_downloads)} PDF downloads`} />
      </div>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-cream-dim">All time</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-5">
        <Tile label="Accounts" value={num(all.accounts)} hint={`${num(all.projects)} with a house added`} />
        <Tile
          label="Active members"
          value={num(all.members_active)}
          hint={Object.entries(all.members_by_plan || {}).map(([k, v]) => `${PLAN_LABELS[k] || k} ${v}`).join(" · ") || "No paid members yet"}
        />
        <Tile label="Revenue" value={money(all.revenue_minor)} hint={`${num(all.paid_orders)} orders`} />
        <Tile label="Email leads" value={num(all.leads)} hint={`${num(all.leads_unsubscribed)} unsubscribed`} />
        <Tile label="Houses added" value={num(all.projects)} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <DailyBars title="Visitors per day" rows={a.daily} field="visitors" />
        <DailyBars title="Article reads per day" rows={a.daily} field="reads" />
        <DailyBars title="New accounts per day" rows={a.daily} field="signups" />
        <DailyBars title="Revenue per day" rows={a.daily} field="revenue_minor" format={money} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Table
          title="Most-read articles"
          head={["Article", "Reads", "Readers"]}
          rows={a.top_articles.map((r) => [
            <Link key={r.path} href={r.path} className="hover:text-gold" title={r.path}>{titles.get(r.path) || r.path}</Link>,
            num(r.views),
            num(r.readers),
          ])}
          empty="No blog posts or guides read in this period yet."
        />
        <Table
          title="Reads by section"
          head={["Section", "Page views"]}
          rows={[
            ["Blog posts", num(p.blog_reads)],
            ["Free guides", num(p.guide_reads)],
            ["State pages", num(p.state_views)],
            ["Calculator uses", num(p.tool_uses)],
            ["PDF checklist downloads", num(p.pdf_downloads)],
          ]}
        />
        <Table
          title="Top pages"
          head={["Page", "Views", "Visitors"]}
          rows={a.top_pages.map((r) => [titles.get(r.path) || r.path, num(r.views), num(r.visitors)])}
        />
        <Table
          title="Where visitors came from"
          head={["Source", "Visitors", "Views"]}
          rows={a.sources.map((r) => [r.source, num(r.visitors), num(r.views)])}
        />
        <Table
          title="Countries and devices"
          head={["Country", "Visitors"]}
          rows={[
            ...a.countries.map((r) => [r.country, num(r.visitors)]),
            ...Object.entries(a.devices || {}).map(([k, v]) => [`Device: ${k}`, num(v)]),
          ]}
        />
        <Table
          title="How members used the product"
          head={["Activity", "Count"]}
          rows={[
            ["Houses added", num(a.usage.projects)],
            ["Photos uploaded", num(a.usage.photos)],
            ["Contracts uploaded for review", num(a.usage.contract_reviews)],
            ["Punch list items", num(a.usage.punch_items)],
            ...Object.entries(a.usage.ai_by_kind || {}).map(([k, v]) => [`AI: ${AI_LABELS[k] || k}`, num(v)]),
            ["Pay button clicks", num(p.pay_clicks)],
          ]}
        />
      </div>

      <div className="mt-6">
        <Table
          title="Latest sign-ups"
          head={["Email", "Joined", "Came from", "House added", "Paid"]}
          rows={a.recent_signups.map((u) => [
            u.email,
            new Date(u.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            u.source,
            u.has_project ? "Yes" : "No",
            u.paid ? "Yes" : "No",
          ])}
          empty="No sign-ups yet."
        />
      </div>
      <p className="mt-6 text-xs text-cream-dim">
        Article reads are page views of blog posts and guides. Revenue is what customers paid through checkout, after discounts and before refunds and Dodo fees. For the step-by-step funnel and campaigns, see{" "}
        <Link href="/admin/funnel" className="text-gold">Visitors and funnel</Link>.
      </p>
    </Container>
  );
}
