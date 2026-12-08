import Link from "next/link";
import { AlertTriangle, ArrowRight, Lightbulb } from "lucide-react";
import RichText from "@/components/blog/RichText";
import { slugify } from "@/content/blog";

/** The article body: headings get ids for the table of contents. */
export default function BlogBody({ blocks }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.h2) {
          return (
            <h2 key={index} id={slugify(block.h2)} className="scroll-mt-24 pt-6 font-display text-2xl font-bold tracking-[-0.02em] text-cream sm:text-3xl">
              {block.h2}
            </h2>
          );
        }
        if (block.h3) return <h3 key={index} className="pt-2 font-display text-xl font-bold text-cream">{block.h3}</h3>;
        if (block.p) return <p key={index} className="text-[1.05rem] leading-8 text-cream"><RichText text={block.p} /></p>;
        if (block.ul || block.ol) {
          const List = block.ol ? "ol" : "ul";
          return (
            <List key={index} className={`space-y-2 pl-6 text-[1.05rem] leading-8 text-cream ${block.ol ? "list-decimal" : "list-disc"} marker:text-gold`}>
              {(block.ul || block.ol).map((item) => (
                <li key={item}><RichText text={item} /></li>
              ))}
            </List>
          );
        }
        if (block.table) {
          return (
            <div key={index} className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-panel text-cream">
                  <tr>{block.table.head.map((cell) => <th key={cell} className="px-4 py-3 font-semibold">{cell}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-line bg-ink-soft">
                  {block.table.rows.map((row) => (
                    <tr key={row.join("|")}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="px-4 py-3 align-top leading-6 text-cream"><RichText text={cell} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {block.table.caption ? <p className="border-t border-line bg-ink-soft px-4 py-2 text-xs text-cream-dim"><RichText text={block.table.caption} /></p> : null}
            </div>
          );
        }
        if (block.callout) {
          const warn = block.callout.tone === "warn";
          const Icon = warn ? AlertTriangle : Lightbulb;
          return (
            <aside key={index} className={`rounded-xl border p-5 ${warn ? "border-[#b45309]/30 bg-[#b45309]/5" : "border-[#15803d]/25 bg-[#15803d]/5"}`}>
              <p className={`flex items-center gap-2 font-semibold ${warn ? "text-[#b45309]" : "text-[#15803d]"}`}>
                <Icon className="h-4 w-4" aria-hidden /> {block.callout.title}
              </p>
              <p className="mt-2 leading-7 text-cream"><RichText text={block.callout.text} /></p>
            </aside>
          );
        }
        if (block.cta) {
          return (
            <aside key={index} className="rounded-xl border border-gold/40 bg-panel p-5">
              <p className="leading-7 text-cream"><RichText text={block.cta.text} /></p>
              <Link href={block.cta.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                {block.cta.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </aside>
          );
        }
        return null;
      })}
    </div>
  );
}
