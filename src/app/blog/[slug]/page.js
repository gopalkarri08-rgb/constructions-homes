import Link from "next/link";
import DisclaimerNote from "@/components/DisclaimerNote";
import { AUTHOR } from "@/lib/legal";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import BlogBody from "@/components/blog/BlogBody";
import RichText from "@/components/blog/RichText";
import { btnPrimary, Eyebrow } from "@/components/ui";
import { BLOG_CATEGORIES, getPost, posts, slugify } from "@/content/blog";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return pageMeta({ title: "Blog", description: "Constructions.homes blog.", path: `/blog/${slug}` });
  return pageMeta({ title: post.seoTitle || post.title, absolute: Boolean(post.seoTitle), description: post.description, path: `/blog/${post.slug}` });
}

function nice(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const toc = post.body.filter((block) => block.h2).map((block) => ({ id: slugify(block.h2), label: block.h2 }));
  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 2);
  const plain = (text) => String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      mainEntityOfPage: `${SITE}/blog/${post.slug}`,
      author: AUTHOR.name ? { "@type": "Person", name: AUTHOR.name, ...(AUTHOR.background ? { description: AUTHOR.background } : {}) } : { "@type": "Organization", name: "Constructions.homes" },
      publisher: { "@type": "Organization", name: "Constructions.homes" },
    },
    post.faq?.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((entry) => ({ "@type": "Question", name: entry.q, acceptedAnswer: { "@type": "Answer", text: plain(entry.a) } })),
        }
      : null,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 2, name: post.title, item: `${SITE}/blog/${post.slug}` },
      ],
    },
  ].filter(Boolean);

  return (
    <Container className="py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-cream-dim hover:text-cream">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All posts
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_16rem]">
        <article className="min-w-0 max-w-3xl">
          <Eyebrow>{BLOG_CATEGORIES.find((c) => c.id === post.category)?.label} · {post.readMinutes} min read</Eyebrow>
          {AUTHOR.name ? (
          <p className="mt-2 text-sm text-cream-dim">
            By <span className="font-semibold text-cream">{AUTHOR.name}</span>
            {AUTHOR.role ? `, ${AUTHOR.role}` : ""}
            {AUTHOR.reviewer ? ` · ${AUTHOR.reviewer}` : ""}
          </p>
        ) : null}
          <h1 className="mt-3 text-balance font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-cream-dim">{post.description}</p>
          <p className="mt-3 text-xs text-cream-dim">
            Published {nice(post.date)}
            {post.updated && post.updated !== post.date ? ` · Updated ${nice(post.updated)}` : ""}
          </p>
          <div className="mt-10">
            <BlogBody blocks={post.body} />
          </div>

          {post.faq?.length ? (
            <section className="mt-14">
              <h2 id="questions" className="font-display text-2xl font-bold text-cream sm:text-3xl">Questions owners ask</h2>
              <div className="mt-5 divide-y divide-line rounded-xl border border-line bg-ink-soft">
                {post.faq.map((entry) => (
                  <details key={entry.q} className="group px-5 py-4">
                    <summary className="cursor-pointer list-none font-semibold text-cream">{entry.q}</summary>
                    <p className="mt-2 leading-7 text-cream"><RichText text={entry.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-12 rounded-xl border border-gold/40 bg-panel p-6">
            <p className="font-display text-xl font-bold text-cream">{post.closing?.title || "You do not have to be a builder to stay in control"}</p>
            <p className="mt-2 leading-7 text-cream"><RichText text={post.closing?.text || "Constructions.homes walks you through each stage of your project with checks in plain English, photo reviews and the records you need."} /></p>
            <Link href={post.closing?.href || "/signup"} className={`${btnPrimary} mt-4`}>
              {post.closing?.label || "Start free"} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </section>

          {post.sources?.length ? (
            <section className="mt-12">
              <h2 className="font-display text-lg font-bold text-cream">Sources</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer" className="text-cream-dim underline decoration-line underline-offset-4 hover:text-cream">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <DisclaimerNote text={EDUCATIONAL_DISCLAIMER} className="mt-8" />
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            {toc.length ? (
              <nav aria-label="In this post">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cream-dim">In this post</p>
                <ol className="mt-3 space-y-2 text-sm">
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a href={`#${entry.id}`} className="text-cream-dim hover:text-cream">{entry.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            {related.length ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cream-dim">Read next</p>
                <ul className="mt-3 space-y-3 text-sm">
                  {related.map((p) => (
                    <li key={p.slug}><Link href={`/blog/${p.slug}`} className="font-semibold text-cream hover:text-gold">{p.title}</Link></li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </aside>
      </div>
    </Container>
  );
}
