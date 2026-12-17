import posts from "./blog-posts.json";

export type Post = {
  slug: string;
  title: string;
  /** Page <title> when `title` is long (keep it under ~44 characters; " - Blue Creative" is appended) */
  seoTitle?: string;
  /** Meta description and summary, 150-160 characters */
  excerpt: string;
  /** Display date, e.g. "Apr 2, 2026" */
  date: string;
  tags: string[];
  cover: string;
  coverW: number;
  coverH: number;
  body: string;
};

export const blogPosts: Post[] = posts as Post[];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

/** "Apr 2, 2026" -> "2026-04-02" (for sitemap and structured data) */
export function isoDate(display: string) {
  const d = new Date(display);
  if (Number.isNaN(d.getTime())) return undefined;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const blogIntro = {
  lead: "Design is more than just aesthetics—it’s a business strategy. Here, we share our latest thinking on ",
  bold1: "brand identity",
  mid1: ", ",
  bold2: "digital experiences",
  mid2: ", and ",
  bold3: "market growth",
  tail: ". Whether you are a startup entering the US market or an established brand looking to scale, find the clarity you need to move forward.",
};

/* ---------- Related content at the end of each post (internal linking) ---------- */

type Topic = "operations" | "commerce" | "product" | "brand";

const postTopics: Record<string, Topic> = {
  "signs-you-need-an-order-management-system": "operations",
  "automate-shopify-quickbooks-reconciliation": "operations",
  "subscription-commerce-off-the-shelf-plugins-break-at-scale": "operations",
  "connect-shopify-to-3pl-order-fulfillment-sync": "operations",
  "shopify-speed-optimization-design-vs-performance": "commerce",
  "how-to-build-a-successful-saas-product": "product",
  "blog-app-development-timeline-efficiency": "product",
  "how-ai-tools-are-transforming-the-creative-industry-driving-efficiency-inspiration-and-business-growth": "product",
  "b2b-tech-design-trends-2026-no-more-boring": "brand",
  "brand-identity-mistakes-us-startups": "brand",
};

type WorkLink = { label: "Service" | "Case study"; title: string; href: string };

const topicWork: Record<Topic, WorkLink[]> = {
  operations: [
    { label: "Service", title: "Operations Systems & Integrations", href: "/services/operations-systems" },
    { label: "Case study", title: "Shipiep: shipping platform and warehouse back office", href: "/projects/shipiep-shipping-platform" },
    { label: "Case study", title: "UFC Ignite: Shopify subscription platform", href: "/projects/advanced-shopify-infrastructure-for-subscription-growth" },
  ],
  commerce: [
    { label: "Case study", title: "AurCore: Shopify store for B2B hardware", href: "/projects/aurcore-shopify-ecommerce" },
    { label: "Case study", title: "UFC Ignite: Shopify subscription platform", href: "/projects/advanced-shopify-infrastructure-for-subscription-growth" },
    { label: "Service", title: "Operations Systems & Integrations", href: "/services/operations-systems" },
  ],
  product: [
    { label: "Case study", title: "Paira: AI matching app, from zero to one", href: "/projects/paira-ai-mobile-app" },
    { label: "Case study", title: "Custom order management system (OMS)", href: "/projects/custom-order-management-system" },
    { label: "Case study", title: "Shipiep: shipping platform and warehouse back office", href: "/projects/shipiep-shipping-platform" },
  ],
  brand: [
    { label: "Case study", title: "Corporate websites and visual identities", href: "/projects/website-design-branding-landing-page" },
    { label: "Case study", title: "AurCore: Shopify store for B2B hardware", href: "/projects/aurcore-shopify-ecommerce" },
    { label: "Case study", title: "Paira: AI matching app, from zero to one", href: "/projects/paira-ai-mobile-app" },
  ],
};

export function relatedWork(slug: string): WorkLink[] {
  return topicWork[postTopics[slug] ?? "operations"];
}

/** Posts on the same topic first, then the newest others. */
export function relatedPosts(slug: string, count = 3): Post[] {
  const topic = postTopics[slug];
  const others = blogPosts.filter((p) => p.slug !== slug);
  const same = others.filter((p) => topic && postTopics[p.slug] === topic);
  const rest = others.filter((p) => !same.includes(p));
  return [...same, ...rest].slice(0, count);
}
