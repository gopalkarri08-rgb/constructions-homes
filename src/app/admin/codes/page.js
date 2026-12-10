import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Container from "@/components/Container";
import { card, Eyebrow } from "@/components/ui";
import { createDiscountCode, createGiftCodes, createPartner, toggleCode } from "@/lib/admin-actions";
import { isAdmin } from "@/lib/admin";
import { getViewer } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Codes and partners", robots: { index: false, follow: false } };

const field = "mt-1 block h-10 w-full rounded-lg border border-line bg-panel px-3 text-sm text-cream";
const button = "inline-flex h-10 items-center rounded-lg bg-gold px-4 text-sm font-semibold text-white hover:bg-gold-bright";
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

function day(value) {
  return value ? new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "No end";
}

export default async function CodesPage({ searchParams }) {
  const params = await searchParams;
  const viewer = await getViewer();
  if (!viewer.user) redirect("/login?next=/admin/codes");
  if (!isAdmin(viewer.user)) notFound();
  const admin = createAdminClient();
  if (!admin) return <Container className="py-12"><p>Service role not configured.</p></Container>;

  const [{ data: codes }, { data: partners }, { data: referred }, { data: paidRows }] = await Promise.all([
    admin.from("promo_codes").select("*").order("created_at", { ascending: false }).limit(500),
    admin.from("partners").select("*").order("created_at", { ascending: false }),
    admin.from("profiles").select("id, referred_by").not("referred_by", "is", null),
    admin.from("checkouts").select("user_id, amount_minor, promo_code").eq("status", "paid"),
  ]);
  const paidBy = new Map();
  for (const row of paidRows ?? []) paidBy.set(row.user_id, (paidBy.get(row.user_id) || 0) + row.amount_minor);
  const partnerStats = new Map();
  for (const p of partners ?? []) partnerStats.set(p.id, { signups: 0, paying: 0, revenue: 0, giftsUsed: 0, giftsMade: 0 });
  const partnerByRef = new Map((partners ?? []).filter((p) => p.ref_code).map((p) => [p.ref_code, p.id]));
  for (const r of referred ?? []) {
    const id = partnerByRef.get(r.referred_by);
    if (!id) continue;
    const stat = partnerStats.get(id);
    stat.signups += 1;
    if (paidBy.has(r.id)) {
      stat.paying += 1;
      stat.revenue += paidBy.get(r.id);
    }
  }
  for (const c of codes ?? []) {
    if (c.kind === "gift" && c.partner_id && partnerStats.has(c.partner_id)) {
      partnerStats.get(c.partner_id).giftsMade += 1;
      partnerStats.get(c.partner_id).giftsUsed += c.uses;
    }
  }
  const discountCodes = (codes ?? []).filter((c) => c.kind === "discount");
  const giftCodes = (codes ?? []).filter((c) => c.kind === "gift");
  const latestGifts = giftCodes.slice(0, 200);
  const partnerName = new Map((partners ?? []).map((p) => [p.id, p.name]));

  return (
    <Container className="py-10">
      <Link href="/admin" className="text-sm text-cream-dim hover:text-cream">← Business overview</Link>
      <Eyebrow className="mt-4">Admin</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-cream">Codes and partners</h1>
      {params.error ? (
        <p role="alert" className="mt-4 rounded-lg border border-[#b91c1c]/30 bg-[#b91c1c]/5 px-4 py-3 text-sm text-[#991b1b]">{params.error}</p>
      ) : null}

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <form action={createDiscountCode} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-cream">New discount code</h2>
          <p className="text-sm text-cream-dim">
            Shared in posts and groups. Link: {SITE}/pricing?code=YOURCODE. Pick a partner to make it their referral discount: anyone who arrives through their
            ?ref= link gets it at checkout automatically.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm text-cream-dim">Code<input name="code" required placeholder="LAUNCH20" className={`${field} uppercase`} /></label>
            <label className="text-sm text-cream-dim">Percent off<input name="percent_off" type="number" min="1" max="90" required defaultValue="20" className={field} /></label>
            <label className="text-sm text-cream-dim">Max uses (blank = no limit)<input name="max_uses" type="number" min="1" className={field} /></label>
            <label className="text-sm text-cream-dim">Ends on<input name="expires_at" type="date" className={field} /></label>
          </div>
          <fieldset className="flex flex-wrap gap-4 text-sm text-cream">
            <label className="flex items-center gap-2"><input type="checkbox" name="plan_stage" defaultChecked /> One stage</label>
            <label className="flex items-center gap-2"><input type="checkbox" name="plan_full_pass" defaultChecked /> All stages</label>
            <label className="flex items-center gap-2"><input type="checkbox" name="plan_extension" /> Extra month</label>
          </fieldset>
          <label className="text-sm text-cream-dim">Partner (optional)
            <select name="partner_id" className={field}>
              <option value="">None</option>
              {(partners ?? []).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <label className="text-sm text-cream-dim">Note<input name="note" className={field} /></label>
          <button type="submit" className={button}>Create code</button>
        </form>

        <form action={createGiftCodes} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-cream">Gift codes for a partner</h2>
          <p className="text-sm text-cream-dim">Single-use codes that open a plan with no payment. Bill the partner yourself. Customers redeem at {SITE}/redeem</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm text-cream-dim">Prefix<input name="prefix" required placeholder="ACMEBANK" className={`${field} uppercase`} /></label>
            <label className="text-sm text-cream-dim">How many<input name="count" type="number" min="1" max="200" required defaultValue="10" className={field} /></label>
            <label className="text-sm text-cream-dim">Plan
              <select name="gift_plan" className={field}>
                <option value="full_pass">All stages</option>
                <option value="stage">One stage</option>
              </select>
            </label>
            <label className="text-sm text-cream-dim">Ends on<input name="expires_at" type="date" className={field} /></label>
          </div>
          <label className="text-sm text-cream-dim">Partner
            <select name="partner_id" className={field}>
              <option value="">None</option>
              {(partners ?? []).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <label className="text-sm text-cream-dim">Note (e.g. invoice number)<input name="note" className={field} /></label>
          <button type="submit" className={button}>Create gift codes</button>
        </form>
      </section>

      <section className={`${card} mt-8 p-5`}>
        <h2 className="font-semibold text-cream">Partners</h2>
        <form action={createPartner} className="mt-4 grid gap-3 sm:grid-cols-5">
          <label className="text-sm text-cream-dim">Name<input name="name" required className={field} /></label>
          <label className="text-sm text-cream-dim">Type
            <select name="kind" className={field}>
              <option value="lender">Lender</option>
              <option value="realtor">Realtor</option>
              <option value="inspector">Inspector</option>
              <option value="builder">Builder</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="text-sm text-cream-dim">Email<input name="email" type="email" className={field} /></label>
          <label className="text-sm text-cream-dim">Referral code<input name="ref_code" placeholder="ACMEBANK" className={`${field} uppercase`} /></label>
          <div className="flex items-end"><button type="submit" className={button}>Add partner</button></div>
        </form>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-cream-dim"><tr><th className="py-2 pr-4">Partner</th><th className="pr-4">Referral link</th><th className="pr-4">Signups</th><th className="pr-4">Paying</th><th className="pr-4">Revenue</th><th>Gift codes used</th></tr></thead>
            <tbody>
              {(partners ?? []).length === 0 ? <tr><td colSpan={6} className="py-3 text-cream-dim">No partners yet.</td></tr> : null}
              {(partners ?? []).map((p) => {
                const s = partnerStats.get(p.id);
                return (
                  <tr key={p.id} className="border-t border-line text-cream">
                    <td className="py-2 pr-4">{p.name}<span className="block text-xs text-cream-dim">{p.kind}{p.email ? ` · ${p.email}` : ""}</span></td>
                    <td className="pr-4 text-xs">{p.ref_code ? `${SITE}/?ref=${p.ref_code}` : "—"}</td>
                    <td className="pr-4 tabular-nums">{s.signups}</td>
                    <td className="pr-4 tabular-nums">{s.paying}</td>
                    <td className="pr-4 tabular-nums">${(s.revenue / 100).toFixed(0)}</td>
                    <td className="tabular-nums">{s.giftsUsed} of {s.giftsMade}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${card} mt-8 p-5`}>
        <h2 className="font-semibold text-cream">Discount codes</h2>
        <table className="mt-3 w-full text-left text-sm">
          <thead className="text-cream-dim"><tr><th className="py-2 pr-4">Code</th><th className="pr-4">Off</th><th className="pr-4">Used</th><th className="pr-4">Ends</th><th className="pr-4">Partner</th><th></th></tr></thead>
          <tbody>
            {discountCodes.length === 0 ? <tr><td colSpan={6} className="py-3 text-cream-dim">No discount codes yet.</td></tr> : null}
            {discountCodes.map((c) => (
              <tr key={c.code} className="border-t border-line text-cream">
                <td className="py-2 pr-4 font-mono">{c.code}{c.active ? "" : <span className="ml-2 text-xs text-cream-dim">off</span>}</td>
                <td className="pr-4">{c.percent_off}%</td>
                <td className="pr-4 tabular-nums">{c.uses}{c.max_uses ? ` / ${c.max_uses}` : ""}</td>
                <td className="pr-4">{day(c.expires_at)}</td>
                <td className="pr-4">{partnerName.get(c.partner_id) || "—"}</td>
                <td>
                  <form action={toggleCode}>
                    <input type="hidden" name="code" value={c.code} />
                    <input type="hidden" name="active" value={c.active ? "false" : "true"} />
                    <button type="submit" className="text-xs font-semibold text-gold">{c.active ? "Turn off" : "Turn on"}</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={`${card} mt-8 p-5`}>
        <h2 className="font-semibold text-cream">Gift codes ({giftCodes.length}, {giftCodes.filter((c) => c.uses > 0).length} used)</h2>
        <p className="mt-1 text-sm text-cream-dim">Newest first. Copy the unused ones to send to the partner.</p>
        <textarea
          readOnly
          rows={6}
          className="mt-3 w-full rounded-lg border border-line bg-panel p-3 font-mono text-xs text-cream"
          defaultValue={latestGifts
            .filter((c) => c.uses === 0 && c.active)
            .map((c) => `${c.code}\t${c.gift_plan === "full_pass" ? "All stages" : "One stage"}\t${partnerName.get(c.partner_id) || ""}\t${SITE}/redeem?code=${c.code}`)
            .join("\n")}
        />
      </section>
    </Container>
  );
}
