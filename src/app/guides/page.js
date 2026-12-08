import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import { card, Eyebrow } from "@/components/ui";
import { guides, TOPICS } from "@/content/guides";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Guides for building, renovating and adding on",
  description: "Free, plain-English guides for US homeowners: building a custom home, renovating, adding on, buying from a builder, contracts, lien waivers and warranties.",
  path: "/guides",
});

export default async function GuidesPage({ searchParams }) {
  const topic = (await searchParams)?.topic;
  const shown = TOPICS.some((t) => t.id === topic) ? guides.filter((g) => g.topic === topic) : guides;
  return (
    <Container className="py-12 sm:py-16">
      <Eyebrow>Free guides</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
        Guides for building, renovating and adding on
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-dim">Plain-English answers to the questions homeowners ask most.</p>
      <nav aria-label="Guide topics" className="mt-8 flex flex-wrap gap-2">
        {[{ id: "", label: "All guides" }, ...TOPICS].map((t) => (
          <Link
            key={t.id || "all"}
            href={t.id ? `/guides?topic=${t.id}` : "/guides"}
            aria-current={(topic || "") === t.id ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${
              (topic || "") === t.id ? "border-gold bg-panel text-gold" : "border-line text-cream-dim hover:text-cream"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {shown.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guides/${guide.slug}`} className={`${card} lift flex h-full flex-col p-6`}>
              <p className="text-xs text-cream-dim">{TOPICS.find((t) => t.id === guide.topic)?.label} · {guide.readMinutes} min read</p>
              <h2 className="mt-2 font-display text-xl font-bold text-cream">{guide.title}</h2>
              <p className="mt-2 flex-1 text-[0.95rem] leading-7 text-cream-dim">{guide.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                Read the guide <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
