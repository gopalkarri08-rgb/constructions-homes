import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Container from "@/components/Container";
import { card, Eyebrow } from "@/components/ui";
import { isAdmin } from "@/lib/admin";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Visitors and funnel", robots: { index: false, follow: false } };

function pct(part, whole) {
  return whole ? `${Math.round((part / whole) * 100)}%` : "—";
}

export default async function FunnelPage({ searchParams }) {
  const params = await searchParams;
  const days = [1, 7, 30, 90].includes(Number(params.days)) ? Number(params.days) : 7;
  const viewer = await getViewer();
  if (!viewer.user) redirect("/login?next=/admin/funnel");
  if (!isAdmin(viewer.user)) notFound();
  const admin = createAdminClient();
  const { data: f, error } = admin ? await admin.rpc("admin_funnel", { p_days: days }) : { data: null };
  if (!f) return <Container className="py-12"><p className="text-cream">Could not load the funnel. {error?.message}</p></Container>;

  const steps = [
    ["Visitors", f.visitors],
    ["Looked at pricing", f.pricing],
    ["Opened sign-up", f.signup_page],
    ["Created an account", f.signups],
    ["Opened Framing (free stage)", f.framing],
    ["Clicked pay", f.pay_clicks],
    ["Paid", f.paid],
  ];
  const maxDaily = Math.max(1, ...f.daily.map((d) => d.visitors));

  return (
    <Container className="py-10">
      <Link href="/admin" className="text-sm text-cream-dim hover:text-cream">← Business overview</Link>
      <Eyebrow className="mt-4">Admin</Eyebrow>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold text-cream">Visitors and funnel</h1>
        <nav className="flex gap-2 text-sm">
          {[1, 7, 30, 90].map((d) => (
            <Link key={d} href={`/admin/funnel?days=${d}`} className={`rounded-lg border px-3 py-1.5 ${d === days ? "border-gold text-gold" : "border-line text-cream-dim"}`}>
              {d === 1 ? "24 hours" : `${d} days`}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mt-2 text-sm text-cream-dim">
        Counted on this site only, without ad trackers. {f.pageviews} page views; {f.anonymous_views} of them from browsers that ask not to be tracked, counted without an ID.
        Leads from the PDF form: {f.leads}. Gift codes redeemed: {f.gifts}.
      </p>

      <section className={`${card} mt-6 p-5`}>
        <h2 className="font-semibold text-cream">Funnel</h2>
        <div className="mt-4 space-y-2">
          {steps.map(([label, value], i) => (
            <div key={label} className="grid grid-cols-[12rem_1fr_6rem] items-center gap-3 text-sm">
              <span className="text-cream">{label}</span>
              <div className="h-6 rounded bg-panel">
                <div className="h-6 rounded bg-gold/70" style={{ width: `${Math.max(1, (value / Math.max(1, f.visitors)) * 100)}%` }} />
              </div>
              <span className="tabular-nums text-cream">
                {value} <span className="text-xs text-cream-dim">{i ? pct(value, steps[i - 1][1]) : ""}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-cream-dim">The small percentage is the share of the step above.</p>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className={`${card} p-5`}>
          <h2 className="font-semibold text-cream">Where visitors came from</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-cream-dim"><tr><th className="py-1.5">Source</th><th>Visitors</th><th>Signups</th><th>Paid</th></tr></thead>
            <tbody>
              {f.by_source.map((s) => (
                <tr key={s.source} className="border-t border-line text-cream">
                  <td className="py-1.5">{s.source}</td><td className="tabular-nums">{s.visitors}</td><td className="tabular-nums">{s.signups}</td><td className="tabular-nums">{s.paid}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-cream-dim">
            Tag your links to see campaigns here, e.g. constructions.homes/?utm_source=reddit&amp;utm_campaign=launch. Partner links use ?ref=CODE.
          </p>
        </section>
        <section className={`${card} p-5`}>
          <h2 className="font-semibold text-cream">Top pages</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-cream-dim"><tr><th className="py-1.5">Page</th><th>Views</th><th>Visitors</th></tr></thead>
            <tbody>
              {f.top_pages.map((p) => (
                <tr key={p.path} className="border-t border-line text-cream">
                  <td className="max-w-[16rem] truncate py-1.5">{p.path}</td><td className="tabular-nums">{p.views}</td><td className="tabular-nums">{p.visitors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className={`${card} p-5`}>
          <h2 className="font-semibold text-cream">Campaigns</h2>
          {f.campaigns.length === 0 ? <p className="mt-3 text-sm text-cream-dim">No tagged campaigns yet.</p> : (
            <table className="mt-3 w-full text-left text-sm">
              <thead className="text-cream-dim"><tr><th className="py-1.5">Campaign</th><th>Source</th><th>Visitors</th><th>Signups</th></tr></thead>
              <tbody>
                {f.campaigns.map((c) => (
                  <tr key={`${c.campaign}-${c.source}-${c.medium}`} className="border-t border-line text-cream">
                    <td className="py-1.5">{c.campaign}</td><td>{c.source}</td><td className="tabular-nums">{c.visitors}</td><td className="tabular-nums">{c.signups}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section className={`${card} p-5`}>
          <h2 className="font-semibold text-cream">By day</h2>
          <div className="mt-3 space-y-1">
            {f.daily.map((d) => (
              <div key={d.day} className="grid grid-cols-[6rem_1fr_7rem] items-center gap-2 text-xs">
                <span className="text-cream-dim">{d.day.slice(5)}</span>
                <div className="h-3 rounded bg-panel"><div className="h-3 rounded bg-gold/60" style={{ width: `${(d.visitors / maxDaily) * 100}%` }} /></div>
                <span className="tabular-nums text-cream">{d.visitors} · {d.signups} · {d.paid}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-cream-dim">Visitors · signups · paid. Devices: {Object.entries(f.devices).map(([k, v]) => `${k} ${v}`).join(", ") || "—"}. Countries: {f.countries.map((c) => `${c.country} ${c.visitors}`).join(", ") || "—"}.</p>
        </section>
      </div>
    </Container>
  );
}
