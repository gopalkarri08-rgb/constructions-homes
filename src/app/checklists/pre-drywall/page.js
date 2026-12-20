import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import PrintButton from "@/components/PrintButton";
import { btnPrimary, btnSecondary, card, Eyebrow } from "@/components/ui";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";

const SITE = "https://constructions.homes";
const PATH = "/checklists/pre-drywall";
const UPDATED = "2026-12-20";

export const metadata = {
  title: { absolute: "Free Pre-Drywall Inspection Checklist (Printable PDF)" },
  description:
    "A free printable pre-drywall walkthrough checklist for new construction: framing, plumbing, electrical, HVAC, insulation, windows and the paperwork to collect before you pay the next draw.",
  alternates: { canonical: PATH },
  openGraph: { title: "Free Pre-Drywall Inspection Checklist (Printable)", url: `${SITE}${PATH}`, type: "article" },
};

const SECTIONS = [
  {
    title: "Before you walk the house",
    items: [
      "Bring the latest plans, the electrical plan and your selections sheet, not the version from the sales office.",
      "Ask the builder which city inspections have passed: framing, plumbing rough, electrical rough, mechanical rough and insulation where your city inspects it.",
      "Book the walkthrough before insulation goes in, or at the latest before drywall is delivered.",
      "Bring a phone with plenty of storage. You will photograph every wall.",
    ],
  },
  {
    title: "Framing",
    items: [
      "Room sizes, ceiling heights and window openings match the plans.",
      "Headers sit over every door and window, with jack and king studs on both sides.",
      "Nothing structural is cut: no notched trusses, no big holes through joists or the middle of beams.",
      "Metal straps, hold-downs and hurricane clips the plans call for are installed and fully nailed.",
      "Blocking is in place for grab bars, TV mounts, heavy mirrors, shelving and cabinets.",
      "Fire blocking is installed at floor and ceiling lines and around chimney and flue openings.",
    ],
  },
  {
    title: "Plumbing",
    items: [
      "Fixtures are where the plans show them: tub, shower valve height, sinks, toilet, laundry, hose bibs, fridge line.",
      "Drain lines slope steadily and are strapped, with no sags.",
      "Supply lines are protected with nail plates where they pass near the edge of a stud.",
      "Ask whether the supply and drain lines were pressure or water tested, and when.",
    ],
  },
  {
    title: "Electrical",
    items: [
      "Count outlets, switches and lights room by room against your electrical plan and any upgrades you paid for.",
      "Low-voltage wiring is in place: data, TV, doorbell, cameras, speakers and alarm.",
      "Boxes for under-cabinet lights, pendants, ceiling fans and exterior lights are where you want them.",
      "Wires are stapled and protected with nail plates near stud edges.",
      "Smoke and carbon monoxide detector locations are wired.",
    ],
  },
  {
    title: "Heating and cooling",
    items: [
      "Every room has a supply register, and returns are where the plans show them.",
      "Ducts are connected, supported and sealed at joints, with no crushed or kinked flex duct.",
      "Bath fans and the range hood vent to the outside, not into the attic.",
    ],
  },
  {
    title: "Insulation and air sealing (if it is already in)",
    items: [
      "Batts fill each cavity fully, with no gaps, compression or missing pieces behind tubs and outlets.",
      "Gaps around windows, doors, pipes and wires through top plates are sealed.",
      "The insulation certificate or R-value labels match what your contract and energy code require.",
    ],
  },
  {
    title: "Windows, roof and water",
    items: [
      "Windows match the order: size, style, grid pattern and tempered glass where required.",
      "No water stains, standing water or wet framing anywhere, especially under windows and in the attic.",
      "Flashing is visible around windows and doors from outside, lapped so water runs out, not in.",
    ],
  },
  {
    title: "Before you pay the next draw",
    items: [
      "Write up every item you found and get the builder's written answer on each one before drywall.",
      "Photograph every wall, ceiling and floor so you know where pipes and wires run later.",
      "Collect a conditional lien waiver for this payment and unconditional waivers for the last one.",
      "Get copies of the passed inspection reports for your records.",
    ],
  },
];

const FAQ = [
  {
    q: "When should a pre-drywall inspection happen?",
    a: "After the framing, plumbing, electrical and HVAC rough-ins are finished and the city has passed its rough inspections, and before the drywall is hung. Many buyers book it just before insulation so they can still see behind it.",
  },
  {
    q: "Should I hire an inspector for the pre-drywall walkthrough?",
    a: "If you can, yes. A private inspector who does phase inspections usually charges a few hundred dollars and checks workmanship the city does not. Use this checklist either way, because it covers your own plans and selections, which only you know.",
  },
  {
    q: "Can I refuse to pay the draw until the problems are fixed?",
    a: "That depends on your contract. Most tie payment to completed and inspected work, so ask the builder to fix or confirm in writing before the drywall draw is released, and read the payment section of your contract before you hold money back.",
  },
];

export default function PreDrywallChecklistPage() {
  const total = SECTIONS.reduce((n, s) => n + s.items.length, 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Free Pre-Drywall Inspection Checklist",
        url: `${SITE}${PATH}`,
        datePublished: UPDATED,
        dateModified: UPDATED,
        author: { "@type": "Organization", name: "Constructions.homes" },
        publisher: { "@type": "Organization", name: "Constructions.homes", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="py-12 sm:py-16">
        <div className="max-w-3xl">
          <Eyebrow>Free printable checklist</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">Pre-drywall inspection checklist</h1>
          <p className="mt-5 text-lg leading-8 text-cream-dim">
            The pre-drywall walkthrough is the last time you will see the bones of your house. Once the drywall is hung, a missing strap, a drain with no slope or an outlet in the wrong place
            costs ten times as much to fix. This one-page checklist has the {total} things worth looking at before the walls close, plus the paperwork to collect before you release the next payment.
            Print it, take it to the site, and tick it off as you go.
          </p>
          <div className="no-print mt-6 flex flex-wrap gap-3">
            <PrintButton className={btnPrimary} label="Print or save as PDF" />
            <Link href="/guides/pre-drywall-walkthrough-checklist" className={btnSecondary}>Read the full pre-drywall guide</Link>
          </div>
          <p className="no-print mt-3 text-sm text-cream-dim">Free, no email needed. Choose “Save as PDF” in the print window to keep a copy on your phone.</p>
        </div>

        <div className={`${card} mt-10 max-w-3xl p-6 sm:p-8 print:border-0 print:p-0`}>
          <p className="text-sm text-cream-dim">
            Address: ________________________ &nbsp; Date: ____________ &nbsp; With: ________________
          </p>
          {SECTIONS.map((section) => (
            <section key={section.title} className="mt-7 break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-cream">{section.title}</h2>
              <ul className="mt-3 space-y-2.5">
                {section.items.map((text) => (
                  <li key={text} className="flex gap-3 text-[0.95rem] leading-7 text-cream">
                    <span aria-hidden className="mt-1.5 h-4 w-4 shrink-0 rounded border border-cream-dim" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="mt-8 text-xs text-cream-dim">From constructions.homes · Updated December 2026 · Educational guide, not a code inspection.</p>
        </div>

        <div className="no-print max-w-3xl">
          <h2 className="mt-14 font-display text-2xl font-bold text-cream">How to use this checklist</h2>
          <div className="mt-4 space-y-4 text-[0.95rem] leading-7 text-cream">
            <p>
              Walk the house room by room rather than trade by trade, because that is how you will notice an outlet missing from a wall you planned a desk against, or a shower valve set for
              someone a foot shorter than you. Mark anything that looks wrong, take a photo, and keep going. You are not expected to judge whether a nail pattern meets code. You are there to
              check that the house matches what you agreed to pay for, and to ask questions while the answers are still cheap.
            </p>
            <p>
              Afterwards, send the builder a short written list and ask for a written reply before drywall is delivered. Then tie the next payment to that reply and to the lien waivers. Members
              get a stage-by-stage version of this for every phase of the build, adjusted to their state, foundation type and climate, with a place to store photos, payments and waivers.
            </p>
          </div>

          <h2 className="mt-14 font-display text-2xl font-bold text-cream">Questions people ask</h2>
          <div className="mt-5 space-y-6">
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-cream">{f.q}</h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-cream-dim">{f.a}</p>
              </div>
            ))}
          </div>

          <section className={`${card} mt-14 p-6 sm:p-8`}>
            <h2 className="font-display text-2xl font-bold text-cream">See how the full guide works</h2>
            <p className="mt-2 text-cream-dim">Walk through a sample project, or start with the free Framing stage.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/sample-project" className={btnPrimary}>View the sample project <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/signup" className={btnSecondary}>Start free</Link>
            </div>
          </section>

          <div className="mt-10">
            <DisclaimerNote text={EDUCATIONAL_DISCLAIMER} />
          </div>
        </div>
      </Container>
    </>
  );
}
