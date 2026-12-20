import { guides } from "@/content/guides";
import { posts } from "@/content/blog";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

export const dynamic = "force-static";

/** A plain-text map of the site for AI assistants and answer engines (llmstxt.org format). */
export function GET() {
  const lines = [
    "# Constructions.homes",
    "",
    "> An independent, stage-by-stage guide for US homeowners building a custom home, renovating, adding on, or buying new from a production builder. It explains what to check at each stage, what to ask the builder, and when to hold a payment. It does not build houses or sell materials.",
    "",
    "## Guides",
    ...guides.map((g) => `- [${g.title}](${SITE}/guides/${g.slug}): ${g.answer || g.description}`),
    "",
    "## Blog",
    ...posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description || ""}`),
    "",
    "## Free tools",
    `- [Payment schedule check](${SITE}/tools/payment-schedule): compares a builder's draw schedule with typical stage costs.`,
    `- [Change order markup calculator](${SITE}/tools/change-order-markup)`,
    `- [Allowance checker](${SITE}/tools/allowances)`,
    `- [Free printable pre-drywall inspection checklist](${SITE}/checklists/pre-drywall)`,
    `- [Sample project](${SITE}/sample-project): what a tracked custom home build looks like, with stages, draws tied to inspections, lien waivers, change orders and a punch list.`,
    `- [Building by state](${SITE}/build-in): codes, climate and inspection notes for each US state.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
