import Link from "next/link";
import {
  Banknote,
  Check,
  EyeOff,
  FileWarning,
  Hammer,
  ListChecks,
  Paintbrush,
  ScrollText,
  ShieldAlert,
  X,
} from "lucide-react";
import Container from "@/components/Container";
import GlimpseCard from "@/components/GlimpseCard";
import PlanCards from "@/components/PlanCards";
import { publicStages } from "@/data/stages-public";
import { pageMeta } from "@/lib/meta";
import { paymentsAvailability } from "@/lib/payments-config";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Constructions.homes — Make sure it's done right",
  description:
    "An independent stage-by-stage guide that helps US homeowners understand what should be done, why, and how to verify it.",
  path: "/",
  absolute: true,
});

const problems = [
  {
    title: "Change orders after the fact",
    text: "The price arrives after the work has started, when saying no is expensive.",
    icon: FileWarning,
  },
  {
    title: "Scopes that skip the hard parts",
    text: "The contract names rooms, not flashing, air sealing, or who pays when an allowance runs out.",
    icon: ScrollText,
  },
  {
    title: "No visibility while the walls are open",
    text: "Framing and rough-in disappear under drywall, often before you have walked them.",
    icon: EyeOff,
  },
  {
    title: "Drywall with no finish level",
    text: "A Level 4 wall is not a Level 5 wall. If the bid is silent, the argument starts after paint.",
    icon: Paintbrush,
  },
  {
    title: "Draws that outrun the inspections",
    text: "Paying for “framing complete” before the shear walls are checked gives up your leverage.",
    icon: Banknote,
  },
];

const answers = [
  {
    title: "Stage by stage",
    text: "Eight stages, in build order. Read the one you are about to pay for.",
    icon: Hammer,
  },
  {
    title: "Best practice, and the minimum",
    text: "The aim, and the line where you stop and ask.",
    icon: Check,
  },
  {
    title: "A checklist while the work is open",
    text: "Walk it while the frame, the rough-in, or the flashing can still be seen.",
    icon: ListChecks,
  },
  {
    title: "Red flags before the next draw",
    text: "Pause the payment while a repair is still cheap.",
    icon: ShieldAlert,
  },
];

const dos = [
  "Walk the open work before it is covered.",
  "Hold a draw until the inspection is signed.",
  "Write the change order before the work starts.",
];

const donts = [
  "Pay for a stage you have not seen.",
  "Treat a verbal allowance as the spec.",
  "Let drywall start on a failed rough-in.",
];

export default async function Home() {
  const viewer = await getViewer();
  const payments = paymentsAvailability();

  return (
    <>
      <section className="border-b border-line">
        <Container className="py-14 sm:py-20 lg:py-24">
          <p className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold/80" aria-hidden="true" />
            US custom homes and major renovations
          </p>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-[2.55rem] font-semibold leading-[1.06] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.35rem]">
            Building a custom home? Know exactly what should happen at every stage.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream">
            Most homeowners build only once. Make sure it&apos;s done right.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            An independent stage-by-stage guide that helps US homeowners understand
            what should be done, why it should be done that way, and how to verify
            it, so they stay informed and in control.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["8 stages", "Wood frame", "IRC + local practice", "From $49"].map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-sm text-gold"
              >
                {chip}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-7 text-sm font-medium tracking-wide text-ink shadow-lg hover:bg-gold-bright"
            >
              Get Started
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="problem-title">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">The problem</p>
          <h2
            id="problem-title"
            className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl"
          >
            You will hear a lot. Very little of it is independent.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {problems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="rounded-2xl border border-line bg-ink-soft p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e7a08f]/15 text-[#e7a08f]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm tabular-nums text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-base leading-7 text-cream-dim">{item.text}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="border-b border-line" aria-labelledby="solution-title">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">How we solve it</p>
          <h2
            id="solution-title"
            className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl"
          >
            A standard you can take to site.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            We don&apos;t hire the builder and we don&apos;t sell the
            material. The membership is the guidance: what to aim for, what is
            still acceptable, what to check, and what should make you pause.
          </p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {answers.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="rounded-2xl border border-[#9dccb0]/30 bg-[#9dccb0]/10 p-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#9dccb0]/40 text-[#9dccb0]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-xs uppercase tracking-[0.16em] text-[#9dccb0]">
                      Step {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-base leading-7 text-cream-dim">{item.text}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <section className="rounded-2xl border border-[#9dccb0]/40 bg-ink-soft p-5">
              <h3 className="font-display text-2xl text-[#9dccb0]">Do</h3>
              <ul className="mt-4 space-y-3">
                {dos.map((line) => (
                  <li key={line} className="flex gap-3 text-base leading-6 text-cream">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#9dccb0]" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-[#e7a08f]/40 bg-ink-soft p-5">
              <h3 className="font-display text-2xl text-[#e7a08f]">Don&apos;t</h3>
              <ul className="mt-4 space-y-3">
                {donts.map((line) => (
                  <li key={line} className="flex gap-3 text-base leading-6 text-cream">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-[#e7a08f]" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </Container>
      </section>

      <section id="stages" className="scroll-mt-20 border-b border-line">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Eight stages</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
            The path of the work. The detail is for members.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            These cards name the stage. The checklist and the red flags open with a
            membership that covers it. The notes assume standard US wood-frame
            construction. Local codes vary by state and municipality.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {publicStages.map((stage) => (
              <li key={stage.slug} className="h-full">
                <GlimpseCard stage={stage} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="plans" className="scroll-mt-20 border-b border-line">
        <Container className="py-14 sm:py-20">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Membership</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
            Choose how long you need the guide.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream-dim">
            The pass covers the whole build. Monthly is there if you want to
            stop. Stage-wise is for the part of the house you are in now.
          </p>
          <div className="mt-10">
            <PlanCards
              signedIn={Boolean(viewer.user)}
              ordersReady={payments.orders}
              monthlyReady={payments.monthly}
            />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 sm:py-24">
          <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-cream sm:text-6xl">
            Read the stage before it is covered up.
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-7 text-sm font-medium text-ink hover:bg-gold-bright"
            >
              Sign up
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line px-7 text-sm text-cream hover:border-gold/40"
            >
              Log in
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
