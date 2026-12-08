import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import { card, Eyebrow } from "@/components/ui";
import { BLOG_CATEGORIES, posts } from "@/content/blog";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Blog: building, renovating and adding on, from the homeowner's side",
  description: "Long reads for homeowners who are not builders: what really happens on a build or renovation, where owners lose money, and how to stay in control.",
  path: "/blog",
});

function nice(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function BlogPage({ searchParams }) {
  const category = (await searchParams)?.category;
  const shown = BLOG_CATEGORIES.some((c) => c.id === category) ? posts.filter((p) => p.category === category) : posts;
  const [lead, ...rest] = shown;
  return (
    <Container className="py-12 sm:py-16">
      <Eyebrow>Blog</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
        From the homeowner&apos;s side of the job site
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-dim">
        Long reads for people who are paying for a build or a renovation but are not builders themselves: what is really
        going on, where owners lose money without noticing, and how to stay in control without becoming an expert.
      </p>
      <nav aria-label="Blog categories" className="mt-8 flex flex-wrap gap-2">
        {[{ id: "", label: "All posts" }, ...BLOG_CATEGORIES].map((c) => (
          <Link
            key={c.id || "all"}
            href={c.id ? `/blog?category=${c.id}` : "/blog"}
            aria-current={(category || "") === c.id ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${
              (category || "") === c.id ? "border-gold bg-panel text-gold" : "border-line text-cream-dim hover:text-cream"
            }`}
          >
            {c.label}
          </Link>
        ))}
      </nav>
      {lead ? (
        <Link href={`/blog/${lead.slug}`} className={`${card} lift mt-8 block p-6 sm:p-8`}>
          <p className="text-xs uppercase tracking-[0.14em] text-gold">{BLOG_CATEGORIES.find((c) => c.id === lead.category)?.label}</p>
          <h2 className="mt-2 max-w-3xl font-display text-2xl font-bold text-cream sm:text-3xl">{lead.title}</h2>
          <p className="mt-3 max-w-3xl text-[1.05rem] leading-8 text-cream-dim">{lead.description}</p>
          <p className="mt-4 text-sm text-cream-dim">{nice(lead.date)} · {lead.readMinutes} min read</p>
        </Link>
      ) : (
        <p className="mt-8 text-cream-dim">No posts in this category yet.</p>
      )}
      <ul className="mt-5 grid gap-5 md:grid-cols-2">
        {rest.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={`${card} lift flex h-full flex-col p-6`}>
              <p className="text-xs uppercase tracking-[0.14em] text-gold">{BLOG_CATEGORIES.find((c) => c.id === post.category)?.label}</p>
              <h2 className="mt-2 font-display text-xl font-bold text-cream">{post.title}</h2>
              <p className="mt-2 flex-1 text-[0.95rem] leading-7 text-cream-dim">{post.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                {post.readMinutes} min read <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
