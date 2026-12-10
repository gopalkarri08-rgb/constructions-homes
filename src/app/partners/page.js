import { Building, ClipboardCheck, Handshake, Landmark } from "lucide-react";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { card, Eyebrow } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "For lenders, realtors and inspectors",
  description:
    "Give your clients a stage-by-stage guide to their build or renovation: gift codes you hand out, or a referral link with a discount for them. Construction lenders, realtors and inspectors.",
  path: "/partners",
});

const KINDS = [
  {
    icon: Landmark,
    title: "Construction lenders",
    text: "Borrowers who check each stage before a draw catch problems early. Hand them a code with the loan documents; it ties payments to finished, inspected work and tracks lien waivers.",
  },
  {
    icon: Building,
    title: "Realtors",
    text: "A closing gift that is useful for buyers of a new home from a builder: the pre-drywall and final walkthrough lists, and the 11-month warranty reminder.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspectors",
    text: "Your clients get the checks between your visits, and a report they can share with you by link. You stay the professional they call.",
  },
];

export default function PartnersPage() {
  return (
    <Container className="py-14 sm:py-20">
      <Eyebrow>Partners</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
        Give your clients a guide to their build
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-cream-dim">
        Constructions.homes walks homeowners through each stage of a custom build, addition, renovation or new home from a builder: what to check, what to ask, and when to hold a payment.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {KINDS.map(({ icon: Icon, title, text }) => (
          <div key={title} className={`${card} p-6`}>
            <Icon className="h-6 w-6 text-gold" aria-hidden />
            <h2 className="mt-4 font-display text-xl font-bold text-cream">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-cream-dim">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-cream">
            <Handshake className="h-6 w-6 text-gold" aria-hidden /> Two ways to work together
          </h2>
          <div className="mt-5 space-y-5 text-[0.95rem] leading-7 text-cream">
            <div>
              <p className="font-semibold">Gift codes</p>
              <p className="text-cream-dim">
                You buy a batch of single-use codes at a volume price and give them to clients. Each opens All stages (or one stage) with no card. You see how many were used.
              </p>
            </div>
            <div>
              <p className="font-semibold">Referral link</p>
              <p className="text-cream-dim">
                Free to join. You get your own link, and your clients get a discount when they sign up through it. You see sign-ups from your link.
              </p>
            </div>
            <p className="text-sm text-cream-dim">
              We do not share your clients&apos; project details with you unless they send you a report link themselves.
            </p>
          </div>
        </section>
        <section className={`${card} p-6`}>
          <h2 className="font-display text-xl font-bold text-cream">Talk to us</h2>
          <p className="mt-1 text-sm text-cream-dim">Tell us who you are, roughly how many clients a year, and which option interests you.</p>
          <div className="mt-5">
            <ContactForm defaultTopic="Partnership" />
          </div>
        </section>
      </div>
    </Container>
  );
}
