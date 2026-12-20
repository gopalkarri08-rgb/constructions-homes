import Link from "next/link";
import { ArrowRight, Check, Circle, Clock } from "lucide-react";
import Container from "@/components/Container";
import { btnPrimary, btnSecondary, card, Eyebrow } from "@/components/ui";
import { publicStages } from "@/data/stages-public";

const PATH = "/sample-project";

export const metadata = {
  title: { absolute: "Sample Project: Tracking a Custom Home Build Stage by Stage" },
  description:
    "See how constructions.homes works on a sample custom home in Texas: stage checklists, a draw schedule tied to inspections, lien waivers, change orders and a punch list. No sign-up needed.",
  alternates: { canonical: PATH },
};

const CONTRACT = 520000;
const usd = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

// Fictional sample data. Status by stage id.
const STAGE_STATUS = { 1: "done", 2: "done", 3: "current" };

const DRAWS = [
  { label: "Deposit at signing", pct: 5, pays: "Permits, engineering, mobilization", proof: "Signed contract, permit issued", status: "paid", waiver: "Unconditional received" },
  { label: "Foundation", pct: 15, pays: "Slab, plumbing under slab", proof: "Foundation inspection passed, engineer letter", status: "paid", waiver: "Unconditional received" },
  { label: "Framing", pct: 20, pays: "Frame, sheathing, trusses", proof: "Framing inspection passed, your framing walkthrough", status: "paid", waiver: "Conditional received, unconditional due" },
  { label: "Dry-in", pct: 15, pays: "Roof, windows, house wrap", proof: "Roof and window flashing photos", status: "due", waiver: "Ask for conditional waiver" },
  { label: "Rough-ins and insulation", pct: 15, pays: "Plumbing, electrical, HVAC, insulation", proof: "Rough inspections passed, pre-drywall walkthrough", status: "upcoming", waiver: "—" },
  { label: "Drywall and finishes", pct: 20, pays: "Drywall, cabinets, flooring, trim", proof: "Finishes match selections sheet", status: "upcoming", waiver: "—" },
  { label: "Completion", pct: 10, pays: "Final punch list, certificate of occupancy", proof: "C.O., punch list closed, final waivers from all subs", status: "upcoming", waiver: "—" },
];

const FRAMING_CHECKS = [
  { text: "Wall heights and window openings match the plans", done: true },
  { text: "Headers, king and jack studs at every opening", done: true },
  { text: "Shear walls and hold-downs where the plans mark them", done: true },
  { text: "Truss bracing installed per the truss sheet", done: true },
  { text: "No cut or notched trusses", done: true, note: "One truss in the garage was notched for the attic stair. Builder had the truss engineer issue a repair detail, installed 11/18." },
  { text: "Framing draw held until the framing inspection passed", done: true },
];

const CHANGES = [
  { what: "Add a 4 ft extension to the covered patio", cost: 6800, days: 3, status: "Approved in writing" },
  { what: "Upgrade kitchen to 36 in range with hood vent outside", cost: 2450, days: 0, status: "Waiting on price breakdown" },
];

const PUNCH = [
  { what: "Primary bath shower valve set at 42 in, plans say 48 in", status: "Fixed before insulation" },
  { what: "Missing blocking for TV mount in living room", status: "Fixed" },
  { what: "Window in bedroom 3 is not tempered but sits next to the tub", status: "Open: replacement ordered" },
];

function StatusIcon({ status }) {
  if (status === "done") return <Check className="h-4 w-4 text-gold" aria-hidden />;
  if (status === "current") return <Clock className="h-4 w-4 text-gold" aria-hidden />;
  return <Circle className="h-4 w-4 text-cream-dim" aria-hidden />;
}

export default function SampleProjectPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <Eyebrow>Sample project · no sign-up needed</Eyebrow>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
          See how a build looks inside constructions.homes
        </h1>
        <p className="mt-5 text-lg leading-8 text-cream-dim">
          This is a made-up project: a 2,650 square foot custom home on a slab near Austin, Texas, built by a general contractor on a fixed-price contract of {usd(CONTRACT)}.
          The owners are three stages in. Everything below is sample data, laid out the way your own project would be once you add your house.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <section className={`${card} p-6 lg:col-span-1`}>
          <h2 className="font-display text-xl font-bold text-cream">The house</h2>
          <dl className="mt-4 space-y-2 text-sm">
            {[
              ["Location", "Travis County, Texas"],
              ["Foundation", "Post-tension slab"],
              ["Climate zone", "2A (hot, humid)"],
              ["Contract", `${usd(CONTRACT)} fixed price`],
              ["Lender", "Construction-to-permanent loan"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line pb-2">
                <dt className="text-cream-dim">{k}</dt>
                <dd className="text-right text-cream">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-6 text-cream-dim">
            Because the house is in Texas on a slab, the checklists add post-tension slab checks, expansive clay, and the Texas rules on retainage and lien notices.
          </p>
        </section>

        <section className={`${card} p-6 lg:col-span-2`}>
          <h2 className="font-display text-xl font-bold text-cream">Stages</h2>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {publicStages.map((s) => {
              const status = STAGE_STATUS[s.id] || "upcoming";
              return (
                <li key={s.slug} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5">
                  <StatusIcon status={status} />
                  <span className="text-sm text-cream">
                    <span className="text-cream-dim">{s.id}.</span> {s.title}
                  </span>
                  <span className="ml-auto text-xs text-cream-dim">{status === "done" ? "Done" : status === "current" ? "In progress" : ""}</span>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <section className={`${card} mt-6 p-6 sm:p-8`}>
        <h2 className="font-display text-xl font-bold text-cream">Payments, tied to inspected work</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-cream-dim">
          Each draw names the work it pays for and the proof you want before releasing it. Texas law has the owner hold back 10 percent of each payment until 30 days after completion, so the
          tracker shows that retainage separately.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-cream-dim">
              <tr className="border-b border-line">
                <th className="py-2 pr-4 font-medium">Draw</th>
                <th className="py-2 pr-4 font-medium">Amount</th>
                <th className="py-2 pr-4 font-medium">Pays for</th>
                <th className="py-2 pr-4 font-medium">Proof before paying</th>
                <th className="py-2 pr-4 font-medium">Status</th>
                <th className="py-2 font-medium">Lien waiver</th>
              </tr>
            </thead>
            <tbody>
              {DRAWS.map((d) => (
                <tr key={d.label} className="border-b border-line align-top">
                  <td className="py-2.5 pr-4 text-cream">{d.label}</td>
                  <td className="py-2.5 pr-4 text-cream">
                    {usd((CONTRACT * d.pct) / 100)} <span className="text-cream-dim">({d.pct}%)</span>
                  </td>
                  <td className="py-2.5 pr-4 text-cream-dim">{d.pays}</td>
                  <td className="py-2.5 pr-4 text-cream-dim">{d.proof}</td>
                  <td className="py-2.5 pr-4 capitalize text-cream">{d.status}</td>
                  <td className="py-2.5 text-cream-dim">{d.waiver}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className={`${card} p-6`}>
          <h2 className="font-display text-xl font-bold text-cream">Framing walkthrough</h2>
          <p className="mt-2 text-sm text-cream-dim">The owners ticked these off on site, with photos.</p>
          <ul className="mt-4 space-y-3">
            {FRAMING_CHECKS.map((c) => (
              <li key={c.text} className="flex gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span className="text-cream">
                  {c.text}
                  {c.note ? <span className="mt-1 block text-cream-dim">{c.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <Link href="/stage/framing" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:underline">
            Open the full Framing stage (free) <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>

        <div className="space-y-6">
          <section className={`${card} p-6`}>
            <h2 className="font-display text-xl font-bold text-cream">Change orders</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {CHANGES.map((c) => (
                <li key={c.what} className="border-b border-line pb-3">
                  <span className="text-cream">{c.what}</span>
                  <span className="mt-1 block text-cream-dim">
                    {usd(c.cost)} · {c.days ? `${c.days} extra days` : "no schedule change"} · {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className={`${card} p-6`}>
            <h2 className="font-display text-xl font-bold text-cream">Punch list</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {PUNCH.map((p) => (
                <li key={p.what} className="border-b border-line pb-3">
                  <span className="text-cream">{p.what}</span>
                  <span className="mt-1 block text-cream-dim">{p.status}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className={`${card} mt-10 p-6 sm:p-8`}>
        <h2 className="font-display text-2xl font-bold text-cream">Set up your own house</h2>
        <p className="mt-2 max-w-2xl text-cream-dim">
          Add your ZIP code and foundation type and the checklists adjust to your county, climate and state rules. The Framing stage is free. One stage is $39, or the whole build is $199.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/signup" className={btnPrimary}>Start free <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <Link href="/checklists/pre-drywall" className={btnSecondary}>Free pre-drywall checklist</Link>
        </div>
      </section>
    </Container>
  );
}
