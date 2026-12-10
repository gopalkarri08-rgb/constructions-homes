import Link from "next/link";
import { ArrowRight, FileSignature } from "lucide-react";
import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import { btnPrimary, card, Eyebrow } from "@/components/ui";
import { STATUTORY_WAIVERS } from "@/data/lien-waivers";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";
import { getProject } from "@/lib/project";
import { US_STATES } from "@/lib/project-options";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Lien waivers for homeowners: the four types, when to get each, and your state's rules",
  description:
    "Conditional and unconditional, progress and final: which lien waiver to get before and after each payment to your builder, and whether your state requires a statutory form.",
  path: "/lien-waivers",
});

const TYPES = [
  { title: "Conditional, progress payment", when: "Before you pay a draw", text: "Says the lien rights for this payment are released once the payment clears. Safe for them to sign before being paid." },
  { title: "Unconditional, progress payment", when: "After that payment clears", text: "Says they have been paid this amount, with no conditions. Never ask anyone to sign this before they are paid; it is the one that protects you later." },
  { title: "Conditional, final payment", when: "Before the final payment", text: "Releases all lien rights for the job once the final payment clears." },
  { title: "Unconditional, final payment", when: "After the final payment clears", text: "The last one. Get it from the builder and every major sub and supplier before you consider the job closed." },
];

export default async function LienWaiversPage({ searchParams }) {
  const params = await searchParams;
  const viewer = await getViewer();
  const { project } = viewer.user ? await getProject(viewer.user.id) : { project: null };
  const state = US_STATES.includes(params.state) ? params.state : project?.state || "";
  const rule = state ? STATUTORY_WAIVERS[state] : null;

  return (
    <Container className="py-12 sm:py-16">
      <Eyebrow>Payments</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream">Lien waivers, in plain English</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-dim">
        If your builder does not pay a subcontractor or supplier, they can usually file a lien on your house, even though you paid the builder. Every state has these mechanics lien laws.
        A lien waiver is their signed release for the money they were paid. Get one with every payment.
      </p>

      <h2 className="mt-12 font-display text-2xl font-bold text-cream">The four types, and when to get each</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {TYPES.map((t) => (
          <div key={t.title} className={`${card} p-5`}>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-gold">{t.when}</p>
            <p className="mt-1 font-semibold text-cream">{t.title}</p>
            <p className="mt-2 text-sm leading-6 text-cream-dim">{t.text}</p>
          </div>
        ))}
      </div>
      <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-[0.95rem] leading-7 text-cream">
        <li>Ask for waivers from the builder and from the major subs and suppliers (framer, plumber, electrician, HVAC, lumber yard, concrete), not just the builder.</li>
        <li>Ask the builder at the start for a list of every sub and supplier on the job, so you know whose waivers to collect.</li>
        <li>Check the amount and the dates on each waiver match the payment.</li>
        <li>On a construction loan, the lender often collects waivers before releasing a draw. Ask what they collect, and keep copies.</li>
      </ul>

      <section className={`${card} mt-12 p-6`}>
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-cream">
          <FileSignature className="h-6 w-6 text-gold" aria-hidden /> Your state&apos;s rules
        </h2>
        <form method="get" className="mt-4 flex flex-wrap gap-2">
          <select name="state" defaultValue={state} aria-label="State" className="h-11 rounded-lg border border-line bg-panel px-3 text-cream">
            <option value="">Choose your state</option>
            {US_STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button type="submit" className="h-11 rounded-lg border border-line px-4 text-sm font-semibold text-cream">Show</button>
        </form>
        {state ? (
          rule ? (
            <div className="mt-5 max-w-3xl space-y-2 text-[0.95rem] leading-7 text-cream">
              <p><strong>{state} sets the waiver form by law</strong> ({rule.cite}).</p>
              <p className="text-cream-dim">{rule.note}</p>
              <p className="text-cream-dim">
                Ask your builder to use the statutory forms, and do not accept a waiver in different wording.{" "}
                <a href={`https://www.google.com/search?q=${encodeURIComponent(`${state} ${rule.cite} lien waiver form`)}`} target="_blank" rel="noreferrer" className="font-semibold text-gold">
                  Find the official form
                </a>
              </p>
            </div>
          ) : (
            <div className="mt-5 max-w-3xl space-y-2 text-[0.95rem] leading-7 text-cream">
              <p><strong>{state} does not set a statutory waiver form.</strong> Any clear written waiver can work.</p>
              <p className="text-cream-dim">
                Make sure each one names the project address, the person signing, the payment amount and date it covers, says whether it is conditional or unconditional and progress or final,
                and is signed and dated. The American Institute of Architects (AIA) publishes standard waiver forms for states without statutory ones.
              </p>
            </div>
          )
        ) : (
          <p className="mt-4 text-sm text-cream-dim">Twelve states set the waiver form by law: {Object.keys(STATUTORY_WAIVERS).join(", ")}.</p>
        )}
      </section>

      <section className={`${card} mt-10 p-6 sm:p-8`}>
        <h2 className="font-display text-2xl font-bold text-cream">Track waivers with each payment</h2>
        <p className="mt-2 max-w-2xl text-cream-dim">
          The Payments tracker ties each payment to its stage, flags any paid without a waiver, and emails you a reminder before a payment is due.
        </p>
        <Link href={viewer.user ? "/payments" : "/signup"} className={`${btnPrimary} mt-5`}>
          {viewer.user ? "Open Payments" : "Start free"} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>

      <div className="mt-8 max-w-3xl">
        <DisclaimerNote text={`${EDUCATIONAL_DISCLAIMER} Lien law is technical and changes; for a dispute or a large payment, talk to a construction attorney in your state.`} />
      </div>
    </Container>
  );
}
