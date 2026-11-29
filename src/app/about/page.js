import Link from "next/link";
import Container from "@/components/Container";
import { EDUCATIONAL_DISCLAIMER, WOOD_FRAME_NOTE } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "About",
  description:
    "Constructions.homes is an independent guide for US custom-home owners, major renovations, and owner-builders. We don't build your house. We help you understand how it should be built.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="py-14 sm:py-20">
      <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">About</p>
      <h1 className="mt-4 max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-cream sm:text-6xl">
        We don&apos;t build your house. We help you understand how your house
        should be built.
      </h1>
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-7 text-cream-dim sm:text-[1.05rem]">
        <p>
          Constructions.homes is for people building a custom home in the United
          States, adding on, or taking on a major renovation. Many will do it
          once. The builder is on site every day. You are not, and the important
          work keeps disappearing under the next stage.
        </p>
        <p>
          This is a guide to that sequence. For each stage it sets out what
          careful work looks like, what is still an acceptable line, a checklist
          you can walk with, and the red flags worth a question before the next
          draw.
        </p>
        <p>
          We don&apos;t hire your builder and we don&apos;t sell materials. The
          aim is narrower: that you can stand in your own house and tell the
          difference between work that is ready to cover and work that is not.
          An owner&apos;s representative, if you hire one, works for you. This
          guide is the briefing you can take to that walk.
        </p>
        <p>{WOOD_FRAME_NOTE}</p>
        <p>{EDUCATIONAL_DISCLAIMER}</p>
      </div>

      <h2 className="mt-14 font-display text-3xl font-semibold tracking-[-0.02em] text-cream">
        How to use it
      </h2>
      <ol className="mt-6 max-w-2xl space-y-3">
        {[
          "Read the stage you are about to start, while that work can still be seen.",
          "Walk the checklist before insulation, drywall, or siding closes it up.",
          "Treat minimum acceptable as a line, not a target.",
          "Treat a red flag as a reason to pause a draw and ask. It is not a script for an argument.",
          "Reconcile allowances and change orders in writing before the work is ordered.",
        ].map((item, index) => (
          <li key={item} className="flex min-h-11 items-center gap-4 rounded-2xl border border-line bg-ink-soft px-4 py-3 text-base leading-6 text-cream">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 font-display text-sm tabular-nums text-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>

      <Link
        href="/signup"
        className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-cream px-6 text-sm font-medium text-ink hover:bg-gold-bright"
      >
        Get Started
      </Link>
    </Container>
  );
}
