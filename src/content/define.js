/**
 * Shared shape for a checkable item. Content files add the words.
 * extra.when limits the item to some houses (see applies() in lib/build-profile).
 */
export function item(slug, title, what, best, minimum, howToCheck, redFlags, questions, extra = {}) {
  return { slug, title, what, best, minimum, howToCheck, redFlags, questions, when: extra.when ?? null, variants: extra.variants ?? [] };
}

/**
 * extra.titles: { slab, crawlspace, basement } replaces the step title for that foundation.
 * extra.overrides: [{ when, set: { title?, summary?, optional? } }] applied when the house matches.
 */
export function sub(slug, title, summary, items, extra = {}) {
  return {
    slug,
    title,
    summary,
    items,
    optional: Boolean(extra.optional),
    why: extra.why ?? [],
    timeHint: extra.timeHint ?? "",
    titles: extra.titles ?? null,
    overrides: extra.overrides ?? [],
  };
}
