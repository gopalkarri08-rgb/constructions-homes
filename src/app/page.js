import Link from "next/link";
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
    text: "A change order often arrives once the work is underway, priced when you have the least leverage to say no or to ask what the original scope already included.",
  },
  {
    title: "Scopes that skip the hard parts",
    text: "The contract names rooms. It may not name flashing, air sealing, or who pays when an allowance runs out. The gap shows up on site, not in the rendering.",
  },
  {
    title: "No visibility while the walls are open",
    text: "Framing and the mechanical rough-in are the house. Drywall covers them, and a draw can be due before you have walked what is about to disappear.",
  },
  {
    title: "Drywall with no finish level",
    text: "A Level 4 wall in a raking light is not a Level 5 wall. If the bid never says which one you bought, the argument starts after the paint is on.",
  },
  {
    title: "Draws that outrun the inspections",
    text: "Draw schedules are often tied to a stage name, not to an inspection that passed. Paying for framing complete before the shear walls are checked is how owners lose the only leverage they had.",
  },
];

const answers = [
  {
    title: "Stage by stage",
    text: "Eight stages, in the order a US wood-frame custom home is usually built. You read the one you are about to pay for.",
  },
  {
    title: "Best practice, and the minimum",
    text: "What careful work looks like, set beside the line you should still insist on. One is the aim. The other is where you stop and ask.",
  },
  {
    title: "A checklist while the work is open",
    text: "Each stage has a list meant to be walked while the frame, the rough-in, or the flashing can still be seen.",
  },
  {
    title: "Red flags before the next draw",
    text: "The specific things that should pause the next payment, written so you can raise them while a repair is still cheap.",
  },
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
          <div className="mt-8">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-7 text-sm font-medium tracking-wide text-ink transition hover:bg-gold-bright"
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
          <ol className="mt-10 grid gap-8 md:grid-cols-2">
            {problems.map((item, index) => (
              <li key={item.title} className="border-t border-line pt-5">
                <p className="font-display text-2xl tabular-nums text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-cream">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-base leading-7 text-cream-dim">{item.text}</p>
              </li>
            ))}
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
            We don&apos;t appoint the contractor and we don&apos;t sell the
            material. The membership is the guidance: what to aim for, what is
            still acceptable, what to check, and what should make you pause.
          </p>
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {answers.map((item, index) => (
              <li key={item.title} className="grid gap-3 py-6 sm:grid-cols-[5rem_1fr] sm:gap-8">
                <p className="font-display text-2xl tabular-nums text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-base leading-7 text-cream-dim">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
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
