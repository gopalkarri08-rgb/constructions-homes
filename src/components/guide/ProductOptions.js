import Link from "next/link";
import { AlertTriangle, FileText } from "lucide-react";
import AllowanceCheck from "@/components/guide/AllowanceCheck";
import { PRODUCT_DISCLAIMER, PRODUCTS_UPDATED, categoriesForItem } from "@/content/products";
import { buildProfile } from "@/lib/build-profile";
import { budgetLabel } from "@/lib/project-options";

const TIER_LABEL = { economy: "Economy", standard: "Standard", premium: "Premium" };
const TIERS = ["economy", "standard", "premium"];

function priceOf(category, tier) {
  return category.price?.[tier] ?? null;
}

function Option({ category, entry, highlight }) {
  const price = priceOf(category, entry.tier);
  const spec = category.spec?.[entry.tier];
  return (
    <div className={`rounded-xl px-4 py-4 ${highlight ? "border-2 border-gold bg-ink" : "border border-line bg-ink"}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border border-line px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-cream-dim">
          {TIER_LABEL[entry.tier]}
        </span>
        {highlight ? <span className="text-[0.65rem] uppercase tracking-[0.14em] text-gold">Your budget level</span> : null}
      </div>
      <p className="mt-2 font-display text-lg font-semibold text-cream">{entry.name}</p>
      <p className="text-sm leading-6 text-cream">{entry.grade}</p>
      {price ? (
        <p className="mt-2 text-sm">
          <span className="font-semibold tabular-nums text-cream">{price}</span>{" "}
          <span className="text-cream-dim">{category.unit}</span>
        </p>
      ) : null}
      {spec ? (
        <div className="mt-3 rounded-lg bg-panel px-3 py-2.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-cream-dim">
            <FileText className="h-3.5 w-3.5" aria-hidden /> Write this in your contract
          </p>
          <p className="mt-1 text-sm leading-6 text-cream">{spec}</p>
        </div>
      ) : null}
      <p className="mt-3 text-sm leading-6 text-cream-dim">{entry.warranty}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {entry.features.map((feature) => (
          <li key={feature} className="rounded-md border border-line px-2.5 py-1 text-xs leading-5 text-cream">{feature}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ProductOptions({ itemSlug, project }) {
  const profile = buildProfile(project);
  const categories = categoriesForItem(itemSlug, profile);
  if (categories.length === 0) return null;
  const tier = TIERS.includes(project?.budget_preference) ? project.budget_preference : "";

  return (
    <details className="group/po rounded-lg border border-line bg-ink-soft" aria-label="Product options">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-gold">
        <span>See product options and prices ({categories.map((category) => category.title).join(", ")})</span>
        <span aria-hidden className="transition-transform group-open/po:rotate-90">›</span>
      </summary>
      <div className="border-t border-line px-3 py-4 sm:px-5">
      <p className="mt-1 text-sm leading-6 text-cream-dim">
        {tier ? `Showing your ${budgetLabel(tier)} level first. ` : ""}
        {!project ? (
          <>
            <Link href="/project" className="font-semibold text-gold">Add your house</Link> to see your level first.
          </>
        ) : null}
      </p>
      <div className="mt-4 space-y-8">
        {categories.map((category) => {
          const mine = category.brands.find((entry) => entry.tier === tier);
          const others = category.brands.filter((entry) => entry !== mine);
          const levels = TIERS.map((t) => ({ tier: t, label: TIER_LABEL[t], price: priceOf(category, t) })).filter((l) => l.price);
          return (
            <div key={category.id}>
              <h4 className="font-display text-lg font-semibold text-cream">{category.title}</h4>
              <p className="mt-1 text-sm leading-6 text-cream">{category.buy}</p>
              {category.notes.map((note) => (
                <p key={note} className="mt-2 flex gap-2 rounded-lg border border-[#b45309]/30 bg-[#b45309]/5 px-3 py-2 text-sm leading-6 text-cream">
                  <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden /> {note}
                </p>
              ))}
              {mine ? (
                <div className="mt-3">
                  <Option category={category} entry={mine} highlight />
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-gold">Compare with the other levels</summary>
                    <div className="mt-3 grid gap-3 lg:grid-cols-2">
                      {others.map((entry) => <Option key={entry.name} category={category} entry={entry} />)}
                    </div>
                  </details>
                </div>
              ) : (
                <div className="mt-3 grid gap-3 lg:grid-cols-3">
                  {category.brands.map((entry) => <Option key={entry.name} category={category} entry={entry} />)}
                </div>
              )}
              {category.priceAll ? <p className="mt-3 text-sm text-cream"><span className="font-semibold">Typical cost:</span> {category.priceAll}</p> : null}
              {levels.length >= 2 ? <AllowanceCheck levels={levels} unit={category.unit} /> : null}
              {category.source ? (
                <p className="mt-2 text-xs text-cream-dim">
                  Prices:{" "}
                  <a href={category.source.url} target="_blank" rel="noreferrer" className="underline">{category.source.label}</a>
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
      <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-cream-dim">
        {PRODUCT_DISCLAIMER} Updated {PRODUCTS_UPDATED}.
      </p>
      </div>
    </details>
  );
}
