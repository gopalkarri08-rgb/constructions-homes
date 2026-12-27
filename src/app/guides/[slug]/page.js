import Link from "next/link";
import DisclaimerNote from "@/components/DisclaimerNote";
import { AUTHOR } from "@/lib/legal";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { btnPrimary, Eyebrow } from "@/components/ui";
import RichText from "@/components/blog/RichText";
import GuideTable from "@/components/GuideTable";
import { getGuide, guides } from "@/content/guides";
import { GUIDE_STATES } from "@/data/guide-states";
import { stateSlug } from "@/data/state-facts";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { pageMeta } from "@/lib/meta";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return pageMeta({ title: "Guide", description: "A guide on Constructions.homes.", path: `/guides/${slug}` });
  return pageMeta({ title: guide.seoTitle || guide.title, absolute: Boolean(guide.seoTitle), description: guide.metaDescription || guide.description, path: `/guides/${guide.slug}` });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const others = [
    ...guides.filter((entry) => entry.slug !== guide.slug && entry.topic === guide.topic),
    ...guides.filter((entry) => entry.slug !== guide.slug && entry.topic !== guide.topic),
  ].slice(0, 3);
  const states = GUIDE_STATES[guide.slug] ?? [];
  const url = `${SITE}/guides/${guide.slug}`;
  const graph = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: guide.title,
      description: guide.description,
      url,
      mainEntityOfPage: url,
      datePublished: guide.published || guide.updated,
      dateModified: guide.updated,
      inLanguage: "en-US",
      author: AUTHOR.name ? { "@type": "Person", name: AUTHOR.name, ...(AUTHOR.background ? { description: AUTHOR.background } : {}) } : { "@type": "Organization", name: "Constructions.homes" },
      publisher: { "@type": "Organization", name: "Constructions.homes", url: SITE },
      ...(guide.answer ? { abstract: guide.answer } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Guides", item: `${SITE}/guides` },
        { "@type": "ListItem", position: 2, name: guide.title, item: url },
      ],
    },
  ];
  if (guide.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: guide.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "") },
      })),
    });
  }
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <Container className="py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="inline-flex items-center gap-1.5 text-sm text-cream-dim hover:text-cream">
        All guides
      </Link>
      <article className="mx-auto mt-6 max-w-3xl">
        <Eyebrow>Guide, {guide.readMinutes} min read</Eyebrow>
        {AUTHOR.name ? (
          <p className="mt-2 text-sm text-cream-dim">
            By <span className="font-semibold text-cream">{AUTHOR.name}</span>
            {AUTHOR.role ? `, ${AUTHOR.role}` : ""}
            {AUTHOR.reviewer ? `, ${AUTHOR.reviewer}` : ""}
          </p>
        ) : null}
        <h1 className="mt-3 text-balance font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-lg leading-8 text-cream-dim">{guide.description}</p>
        <p className="mt-2 text-xs text-cream-dim">
          Updated {new Date(guide.updated).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>
        {guide.answer ? (
          <div className="mt-8 rounded-xl bg-panel p-5">
            <p className="text-xs font-semibold text-cream-dim">The short answer</p>
            <p className="mt-2 text-[1.05rem] leading-8 text-cream"><RichText text={guide.answer} /></p>
          </div>
        ) : null}
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-cream">{section.heading}</h2>
            {(section.paragraphs || []).map((text) => (
              <p key={text.slice(0, 40)} className="mt-4 text-[1.05rem] leading-8 text-cream"><RichText text={text} /></p>
            ))}
            {section.table ? <GuideTable table={section.table} /> : null}
            {(section.after || []).map((text) => (
              <p key={text.slice(0, 40)} className="mt-4 text-[1.05rem] leading-8 text-cream"><RichText text={text} /></p>
            ))}
            {section.list ? (
              <ul className="mt-3 space-y-2">
                {section.list.map((item) => (
                  <li key={item} className="flex gap-3 text-[1.05rem] leading-7 text-cream">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span><RichText text={item} /></span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {guide.faq?.length ? (
          <section className="mt-12" aria-labelledby="faq">
            <h2 id="faq" className="font-display text-2xl font-bold text-cream">Questions people ask</h2>
            {guide.faq.map((item) => (
              <div key={item.q} className="mt-6">
                <h3 className="text-lg font-semibold text-cream">{item.q}</h3>
                <p className="mt-2 text-[1.05rem] leading-8 text-cream"><RichText text={item.a} /></p>
              </div>
            ))}
          </section>
        ) : null}
        <div className="mt-12 rounded-xl border border-gold/30 bg-gold/5 p-6">
          <p className="font-display text-xl font-bold text-cream">Check it on your own site</p>
          <p className="mt-2 text-cream-dim">Use the checklist on your phone while you walk the site, and keep a record of what you found.</p>
          <Link href={guide.cta.href} className={`${btnPrimary} mt-4`}>
            {guide.cta.label}
          </Link>
        </div>
        <section className="mt-12" aria-labelledby="your-state">
          <h2 id="your-state" className="font-display text-2xl font-bold text-cream">What applies in your state</h2>
          <p className="mt-4 text-[1.05rem] leading-8 text-cream">
            {states.length ? (
              <>
                This guide mentions{" "}
                {states.map((state, index) => (
                  <span key={state}>
                    {index === 0 ? "" : index === states.length - 1 ? (states.length > 2 ? ", and " : " and ") : ", "}
                    <Link href={`/build-in/${stateSlug(state)}`} className="font-semibold text-gold underline decoration-gold/30 underline-offset-4 hover:decoration-gold">{state}</Link>
                  </span>
                ))}
                . Each state page covers the building code, frost depth, radon, and lien and payment rules there.{" "}
              </>
            ) : (
              "Building codes, frost depth, radon, and lien and payment rules change from state to state. "
            )}
            <Link href="/build-in" className="font-semibold text-gold underline decoration-gold/30 underline-offset-4 hover:decoration-gold">
              {states.length ? "See every state" : "Find your state"}
            </Link>
            .
          </p>
        </section>
        <DisclaimerNote text={EDUCATIONAL_DISCLAIMER} className="mt-8" />
        <nav className="mt-10 border-t border-line pt-6" aria-label="More guides">
          <p className="text-sm font-semibold text-cream">More guides</p>
          <ul className="mt-3 space-y-2">
            {others.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/guides/${entry.slug}`} className="text-gold hover:text-gold-bright">{entry.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </Container>
  );
}
