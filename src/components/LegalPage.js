import Link from "next/link";
import Container from "@/components/Container";
import { Eyebrow } from "@/components/ui";
import { contactEmail, LEGAL } from "@/lib/legal";

/** Shared layout for Terms, Privacy and Refunds. sections: [{ heading, paragraphs?, list? }] */
export default function LegalPage({ title, intro, sections, effective }) {
  const email = contactEmail();
  return (
    <Container className="py-12 sm:py-16">
      <article className="max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-cream-dim">Effective {effective || LEGAL.effective}</p>
        {LEGAL.draft ? (
          <p className="mt-4 rounded-lg border border-[#b45309]/30 bg-[#b45309]/5 px-4 py-3 text-sm text-cream">
            This page is being finalized. If anything here is unclear, contact us before you buy.
          </p>
        ) : null}
        <p className="mt-6 text-[0.95rem] leading-7 text-cream">{intro}</p>
        {sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="font-display text-xl font-bold text-cream">{section.heading}</h2>
            {(section.paragraphs || []).map((text) => (
              <p key={text} className="mt-3 text-[0.95rem] leading-7 text-cream">{text}</p>
            ))}
            {section.list ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem] leading-7 text-cream">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-cream">Contact</h2>
          <p className="mt-3 text-[0.95rem] leading-7 text-cream">
            {LEGAL.entity ? `${LEGAL.operator} is operated by ${LEGAL.entity}. ` : ""}
            Questions:{" "}
            <Link href="/contact" className="font-semibold text-gold">send us a message</Link>
            {email ? (
              <>
                {" "}or email <a href={`mailto:${email}`} className="font-semibold text-gold">{email}</a>
              </>
            ) : null}
            . We reply by email, usually within one business day.
          </p>
        </section>
      </article>
    </Container>
  );
}
