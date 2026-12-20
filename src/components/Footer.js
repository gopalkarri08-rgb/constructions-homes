import Link from "next/link";
import { EDUCATIONAL_DISCLAIMER, WOOD_FRAME_NOTE } from "@/lib/disclaimer";
import Container from "./Container";
import Logo from "./Logo";

const columns = [
  {
    title: "Guide",
    links: [
      { href: "/stages", label: "All stages" },
      { href: "/stage/framing", label: "Framing (free)" },
      { href: "/before-you-sign", label: "Before you sign (free)" },
      { href: "/guides", label: "Guides" },
      { href: "/blog", label: "Blog" },
      { href: "/build-in", label: "Building by state" },
      { href: "/tools", label: "Free calculators" },
      { href: "/checklists/pre-drywall", label: "Pre-drywall checklist (free)" },
      { href: "/sample-project", label: "Sample project" },
      { href: "/es", label: "En español" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/partners", label: "For lenders and realtors" },
      { href: "/redeem", label: "Redeem a gift code" },
      { href: "/pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/refunds", label: "Refunds" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Log in" },
      { href: "/signup", label: "Create free account" },
      { href: "/dashboard", label: "My build" },
      { href: "/pricing", label: "Plans" },
    ],
  },
];

export default function Footer({ user }) {
  const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <footer className="mt-auto border-t border-line bg-ink-soft">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-cream-dim">
              An independent guide for US homeowners building, renovating, adding on or buying new. We don&apos;t
              build houses or sell materials.
            </p>
            {contact ? (
              <a href={`mailto:${contact}`} className="mt-4 inline-block text-sm font-medium text-gold">
                {contact}
              </a>
            ) : null}
          </div>
          {columns
            .map((column) => ({
              ...column,
              links: column.links.filter((link) =>
                user
                  ? !["/before-you-sign", "/login", "/signup", "/stage/framing"].includes(link.href)
                  : link.href !== "/dashboard" && !(column.title === "Account" && link.href === "/pricing"),
              ),
            }))
            .map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold text-cream">{column.title}</p>
              <ul className="mt-4 space-y-0 sm:space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-cream-dim hover:text-cream sm:min-h-0">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6 text-xs leading-5 text-cream-dim">
          <p>{WOOD_FRAME_NOTE} {EDUCATIONAL_DISCLAIMER} <Link href="/disclaimer" className="underline underline-offset-2 hover:text-cream">Full disclaimer</Link>.</p>
          <p className="mt-2">Account and project details are used to personalize the guide. We do not sell them.</p>
          <p className="mt-4">© {new Date().getFullYear()} Constructions.homes</p>
        </div>
      </Container>
    </footer>
  );
}
