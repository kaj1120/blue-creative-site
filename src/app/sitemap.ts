import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { caseStudies } from "@/content/cases";
import { blogPosts, isoDate } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const postDates = blogPosts.map((p) => isoDate(p.date)).filter((d): d is string => Boolean(d));
  const latestPost = postDates.sort().at(-1);
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/services/operations-systems`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.6 },
    ...caseStudies.map((c) => ({ url: `${base}/projects/${c.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...blogPosts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: isoDate(p.date), changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
