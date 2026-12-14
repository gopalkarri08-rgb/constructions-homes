import { BadgeCheck, Building, ClipboardCheck, Handshake, Landmark } from "lucide-react";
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

const BADGE_HTML = `<a href="https://constructions.homes/?ref=YOUR-CODE" title="Stage-by-stage guide for homeowners building a house">
  <img src="https://constructions.homes/badge/recommended-resource.svg" width="240" height="64"
       alt="Recommended resource: Constructions.homes, a stage-by-stage guide for building a house">
</a>`;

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

      <section className={`${card} mt-14 p-6 sm:p-8`} id="badge">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-cream">
          <BadgeCheck className="h-6 w-6 text-gold" aria-hidden /> Recommend us on your website
        </h2>
        <p className="mt-3 max-w-3xl text-[0.95rem] leading-7 text-cream-dim">
          If you send clients our way, you're welcome to put this badge on your resources or new-construction page. It tells your clients where to find the checklists between your visits, and it links through your own referral code, so anyone who signs up from your site gets their discount and shows up in your partner numbers.
        </p>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badge/recommended-resource.svg" width={240} height={64} alt="Recommended resource: Constructions.homes badge" className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-cream">Copy this into your website</p>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-all rounded-lg border border-line bg-white p-4 text-xs leading-5 text-cream select-all">{BADGE_HTML}</pre>
            <p className="mt-2 text-xs leading-5 text-cream-dim">
              Replace YOUR-CODE with the code from your partner link. Don't have one yet? Use the form above and we'll set it up the same day.
            </p>
          </div>
        </div>
      </section>
    </Container>
  );
}
