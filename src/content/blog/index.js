import { customHomePost } from "./build-a-custom-home";
import { kitchenRemodelPost } from "./kitchen-remodel";
import { homeAdditionPost } from "./home-addition";
import { builderBuyerPost } from "./buying-from-a-builder";
import { bathroomRemodelPost } from "./bathroom-remodel";
import { basementPost } from "./basement-finish";
import { builderDisappearsPost } from "./builder-disappears";
import { contractTypesPost } from "./fixed-price-vs-cost-plus";
import { bestAppsPost } from "./best-apps-building-a-house";

/**
 * Long-form blog posts. Each post is data: blocks render in components/blog/BlogBody.
 * Block types: { h2 }, { h3 }, { p }, { ul: [] }, { ol: [] }, { table: { head, rows } },
 * { callout: { tone: "tip" | "warn", title, text } }, { cta: { href, label, text } }.
 * Text may contain [links](/path) and **bold**. Every number has a source in `sources`.
 */
export const BLOG_CATEGORIES = [
  { id: "new", label: "Building a new house" },
  { id: "buyer", label: "Buying from a builder" },
  { id: "renovation", label: "Renovating" },
  { id: "addition", label: "Adding on" },
  { id: "money", label: "Contracts and money" },
];

export const posts = [
  customHomePost,
  builderBuyerPost,
  kitchenRemodelPost,
  homeAdditionPost,
  bathroomRemodelPost,
  basementPost,
  builderDisappearsPost,
  contractTypesPost,
  bestAppsPost,
]
  .map((post) => ({ ...post, readMinutes: readMinutes(post) }))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug) {
  return posts.find((post) => post.slug === slug) ?? null;
}

export function slugify(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** About 230 words a minute, counting every text block, list item, table cell and FAQ. */
function readMinutes(post) {
  const words = [];
  const add = (text) => words.push(...String(text || "").split(/\s+/).filter(Boolean));
  for (const block of post.body) {
    for (const value of Object.values(block)) {
      if (typeof value === "string") add(value);
      else if (Array.isArray(value)) value.forEach(add);
      else if (value && typeof value === "object") {
        add(value.title);
        add(value.text);
        (value.head || []).forEach(add);
        (value.rows || []).flat().forEach(add);
      }
    }
  }
  (post.faq || []).forEach((entry) => {
    add(entry.q);
    add(entry.a);
  });
  return Math.max(3, Math.round(words.length / 230));
}
