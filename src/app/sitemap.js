import { guides } from "@/content/guides";
import { posts } from "@/content/blog";
import { publicStages } from "@/data/stages-public";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

export default function sitemap() {
  const now = new Date();
  const pages = ["", "/stages", "/before-you-sign", "/pricing", "/guides", "/blog", "/about", "/contact", "/terms", "/privacy", "/refunds", "/disclaimer"].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
  const stages = publicStages.map((stage) => ({
    url: `${SITE}/stage/${stage.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const articles = guides.map((guide) => ({
    url: `${SITE}/guides/${guide.slug}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const blog = posts.map((post) => ({
    url: `${SITE}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [...pages, ...stages, ...articles, ...blog];
}
