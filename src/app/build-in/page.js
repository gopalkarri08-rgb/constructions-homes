import Link from "next/link";
import Container from "@/components/Container";
import { SectionTitle } from "@/components/ui";
import { stateSlug } from "@/data/state-facts";
import { pageMeta } from "@/lib/meta";
import { US_STATES } from "@/lib/project-options";

export const metadata = pageMeta({
  title: "Building a house by state: codes, climate, radon and costs",
  description:
    "Pick your state to see the building and energy code in force, climate zones, frost depth, radon, typical custom-home costs, and what to check at each stage.",
  path: "/build-in",
});

export default function StatesIndex() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionTitle
        as="h1"
        eyebrow="By state"
        title="Building a house in your state"
        lede="The code in force, climate zones, frost depth, radon and typical costs, plus what to check at each stage before it is covered up."
      />
      <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
        {US_STATES.map((name) => (
          <li key={name}>
            <Link href={`/build-in/${stateSlug(name)}`} className="block py-2 text-cream hover:text-gold">
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
