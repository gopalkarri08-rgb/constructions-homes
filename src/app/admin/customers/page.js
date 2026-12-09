import { getPublicStage } from "@/data/stages-public";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Container from "@/components/Container";
import ConfirmSubmit from "@/components/ConfirmSubmit";
import { card, Eyebrow } from "@/components/ui";
import { isAdmin } from "@/lib/admin";
import { endAccess, grantAccess } from "@/lib/admin-actions";
import { planName } from "@/lib/access";
import { isPassId, REFUND } from "@/lib/plans";
import { projectStages } from "@/lib/build-profile";
import { buildTypeLabel, projectLine } from "@/lib/project-options";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Customers", robots: { index: false, follow: false } };

function day(value) {
  return value ? new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
}

async function allUsers(admin) {
  const users = [];
  for (let page = 1; page <= 10; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`Could not list accounts: ${error.message}`);
    const batch = data?.users ?? [];
    users.push(...batch);
    if (batch.length < 1000) break;
  }
  return users;
}

export default async function CustomersPage({ searchParams }) {
  const viewer = await getViewer();
  if (!viewer.user) redirect("/login?next=/admin/customers");
  if (!isAdmin(viewer.user)) notFound();
  const admin = createAdminClient();
  if (!admin) return <Container className="py-12"><p className="text-cream">Add SUPABASE_SERVICE_ROLE_KEY to use the admin pages.</p></Container>;

  const params = await searchParams;
  const q = String(params.q || "").trim().toLowerCase();
  const id = String(params.id || "");
  const users = await allUsers(admin);
  const matches = q ? users.filter((u) => (u.email || "").toLowerCase().includes(q)).slice(0, 50) : [];
  const chosen = id ? users.find((u) => u.id === id) : matches.length === 1 ? matches[0] : null;

  let detail = null;
  if (chosen) {
    const since30 = new Date(Date.now() - 30 * 86_400_000).toISOString();
    const [profile, project, memberships, checks, photos, usage, reports, draws] = await Promise.all([
      admin.from("profiles").select("name, location, weekly_email").eq("id", chosen.id).maybeSingle(),
      admin.from("projects").select("*").eq("user_id", chosen.id).maybeSingle(),
      admin.from("memberships").select("plan, stage_slug, status, starts_at, expires_at, created_at").eq("user_id", chosen.id).order("created_at", { ascending: false }),
      admin.from("user_item_checks").select("stage_slug", { count: "exact", head: true }).eq("user_id", chosen.id).eq("checked", true),
      admin.from("photos").select("id", { count: "exact", head: true }).eq("user_id", chosen.id),
      admin.from("ai_usage").select("kind").eq("user_id", chosen.id).gte("created_at", since30),
      admin.from("content_reports").select("stage_slug, item_slug, message, created_at").eq("user_id", chosen.id).order("created_at", { ascending: false }).limit(10),
      admin.from("draws").select("amount_usd, status").eq("user_id", chosen.id),
    ]);
    // Refund check for the newest pass or extension: days since it started, AI reviews since then, stages with ticks.
    const latest = (memberships.data ?? []).find((m) => (isPassId(m.plan) || m.plan === "extension" || m.plan === "stage") && m.status !== "expired");
    let refund = null;
    if (latest) {
      const since = latest.starts_at || latest.created_at;
      const [aiSince, tickedStages] = await Promise.all([
        admin.from("ai_usage").select("id", { count: "exact", head: true }).eq("user_id", chosen.id).gte("created_at", since),
        admin.from("user_item_checks").select("stage_slug").eq("user_id", chosen.id).eq("checked", true),
      ]);
      const days = Math.floor((Date.now() - new Date(latest.created_at).getTime()) / 86_400_000);
      const ai = aiSince.count ?? 0;
      const stages = new Set((tickedStages.data ?? []).map((row) => row.stage_slug)).size;
      const maxAi = latest.plan === "extension" ? 0 : REFUND.maxAiReviews;
      const checks = [
        { label: `Asked within ${REFUND.days} days`, value: `${days} day${days === 1 ? "" : "s"} since paying`, ok: days <= REFUND.days },
        { label: `No more than ${maxAi} AI reviews`, value: `${ai} used`, ok: ai <= maxAi },
        ...(latest.plan === "extension" || latest.plan === "stage" ? [] : [{ label: `Checks in no more than ${REFUND.maxStages} stages`, value: `${stages} stage${stages === 1 ? "" : "s"}`, ok: stages <= REFUND.maxStages }]),
      ];
      refund = { plan: latest.plan, checks, eligible: checks.every((c) => c.ok) };
    }
    const usageByKind = (usage.data ?? []).reduce((acc, row) => ({ ...acc, [row.kind]: (acc[row.kind] || 0) + 1 }), {});
    const paid = (draws.data ?? []).filter((d) => d.status === "paid").reduce((sum, d) => sum + Number(d.amount_usd || 0), 0);
    detail = {
      profile: profile.data,
      project: project.data,
      memberships: memberships.data ?? [],
      checks: checks.count ?? 0,
      photos: photos.count ?? 0,
      usageByKind,
      reports: reports.data ?? [],
      paid,
      draws: draws.data?.length ?? 0,
      refund,
    };
  }

  return (
    <Container className="py-10 sm:py-12">
      <Link href="/admin" className="text-sm text-gold">← Business overview</Link>
      <Eyebrow className="mt-4">Admin</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream">Customers</h1>
      <form className="mt-5 flex max-w-xl gap-2" action="/admin/customers">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search by email"
          className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-ink-soft px-3 text-sm text-cream outline-none focus:border-gold"
        />
        <button type="submit" className="h-11 rounded-lg bg-gold px-4 text-sm font-semibold text-white">Search</button>
      </form>
      <p className="mt-2 text-xs text-cream-dim">{users.length} accounts in total.</p>

      {q && !chosen ? (
        <ul className="mt-6 max-w-xl divide-y divide-line rounded-xl border border-line bg-ink-soft text-sm">
          {matches.map((u) => (
            <li key={u.id}>
              <Link href={`/admin/customers?id=${u.id}`} className="flex justify-between gap-3 px-3 py-2.5 hover:bg-panel">
                <span className="truncate text-cream">{u.email}</span>
                <span className="shrink-0 text-xs text-cream-dim">{day(u.created_at)}</span>
              </Link>
            </li>
          ))}
          {!matches.length ? <li className="px-3 py-2.5 text-cream-dim">No account matches “{q}”.</li> : null}
        </ul>
      ) : null}

      {chosen && detail ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-6">
            <section className={`${card} p-5`}>
              <p className="font-display text-xl font-bold text-cream">{chosen.email}</p>
              <p className="mt-1 text-sm text-cream-dim">
                {detail.profile?.name || "No name"} · joined {day(chosen.created_at)} · last sign-in {day(chosen.last_sign_in_at)}
                {detail.profile?.weekly_email === false ? " · weekly email off" : ""}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div><dt className="text-xs text-cream-dim">Checks ticked</dt><dd className="font-semibold text-cream">{detail.checks}</dd></div>
                <div><dt className="text-xs text-cream-dim">Photos</dt><dd className="font-semibold text-cream">{detail.photos}</dd></div>
                <div><dt className="text-xs text-cream-dim">Payments tracked</dt><dd className="font-semibold text-cream">{detail.draws}</dd></div>
                <div><dt className="text-xs text-cream-dim">Paid to builder</dt><dd className="font-semibold text-cream">${Math.round(detail.paid).toLocaleString("en-US")}</dd></div>
              </dl>
            </section>
            <section className={`${card} p-5`}>
              <p className="font-semibold text-cream">House</p>
              {detail.project ? (
                <div className="mt-2 space-y-1 text-sm text-cream">
                  <p>{detail.project.name} · {buildTypeLabel(detail.project.construction_type)}</p>
                  <p className="text-cream-dim">{projectLine(detail.project)}</p>
                  <p className="text-cream-dim">
                    {[detail.project.city, detail.project.state, detail.project.zip, detail.project.county_name].filter(Boolean).join(", ")}
                    {detail.project.climate_zone ? ` · zone ${detail.project.climate_zone}` : ""}
                  </p>
                  <p className="text-cream-dim">
                    Stages in project: {projectStages(detail.project).filter((s) => s.included).length} of 8
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-cream-dim">No house added yet.</p>
              )}
            </section>
            <section className={`${card} p-5`}>
              <p className="font-semibold text-cream">AI use, last 30 days</p>
              <p className="mt-2 text-sm text-cream-dim">
                {Object.entries(detail.usageByKind).map(([kind, n]) => `${kind.replace("_", " ")}: ${n}`).join(" · ") || "None"}
              </p>
            </section>
            {detail.reports.length ? (
              <section className={`${card} p-5`}>
                <p className="font-semibold text-cream">Problems they reported</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {detail.reports.map((r) => (
                    <li key={r.created_at}>
                      <span className="text-xs text-cream-dim">{day(r.created_at)} · {r.stage_slug}/{r.item_slug}</span>
                      <p className="text-cream">{r.message}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
          <aside className="space-y-6">
            {detail.refund ? (
              <section className={`${card} p-5`}>
                <p className="font-semibold text-cream">Refund check · {planName(detail.refund.plan)}</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {detail.refund.checks.map((c) => (
                    <li key={c.label} className="flex justify-between gap-3">
                      <span className="text-cream-dim">{c.ok ? "✓" : "✗"} {c.label}</span>
                      <span className={c.ok ? "text-[#15803d]" : "text-[#b91c1c]"}>{c.value}</span>
                    </li>
                  ))}
                </ul>
                <p className={`mt-3 text-sm font-semibold ${detail.refund.eligible ? "text-[#15803d]" : "text-[#b91c1c]"}`}>
                  {detail.refund.eligible ? "Qualifies for a full refund. Refund it in Dodo; access ends automatically." : "Does not qualify under the guarantee."}
                </p>
              </section>
            ) : null}
            <section className={`${card} p-5`}>
              <p className="font-semibold text-cream">Plans</p>
              <ul className="mt-2 space-y-2 text-sm">
                {detail.memberships.map((m) => (
                  <li key={m.created_at} className="text-cream">
                    {planName(m.plan)}{m.stage_slug ? ` (${getPublicStage(m.stage_slug)?.title ?? m.stage_slug})` : ""} · <span className="text-cream-dim">{m.status}</span>
                    <span className="block text-xs text-cream-dim">{day(m.starts_at)} → {m.expires_at ? day(m.expires_at) : "no end date"}</span>
                  </li>
                ))}
                {!detail.memberships.length ? <li className="text-cream-dim">Free account.</li> : null}
              </ul>
              <form action={grantAccess} className="mt-4 flex flex-wrap items-end gap-2">
                <input type="hidden" name="user_id" value={chosen.id} />
                <label className="text-xs text-cream-dim">
                  Months
                  <select name="months" defaultValue="12" className="mt-1 block h-10 rounded-lg border border-line bg-ink-soft px-2 text-sm text-cream">
                    {[1, 3, 6, 12].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
                <ConfirmSubmit
                  message={`Give ${chosen.email} All stages access, or extend it?`}
                  className="h-10 rounded-lg bg-gold px-4 text-sm font-semibold text-white"
                >
                  Give or extend access
                </ConfirmSubmit>
              </form>
              <p className="mt-2 text-xs text-cream-dim">Extends a live pass from its end date, or starts a new one today. No payment is taken.</p>
              {detail.memberships.some((m) => m.status === "active" || m.status === "cancelled") ? (
                <form action={endAccess} className="mt-4">
                  <input type="hidden" name="user_id" value={chosen.id} />
                  <ConfirmSubmit message={`End all access for ${chosen.email} now?`} className="text-sm font-semibold text-[#b91c1c]">
                    End access now
                  </ConfirmSubmit>
                </form>
              ) : null}
            </section>
          </aside>
        </div>
      ) : null}
    </Container>
  );
}
