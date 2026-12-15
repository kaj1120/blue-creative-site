import type { Metadata } from "next";
import { faq, site } from "@/content/site";

type Image = { url: string; width?: number; height?: number; alt?: string };

const defaultImage: Image = { url: site.ogImage, width: 1200, height: 630, alt: site.name };

type PageMetaInput = {
  /** Goes through the "%s - Blue Creative" template from the root layout */
  title?: string;
  /** Used as-is, without the template (home page) */
  absoluteTitle?: string;
  description: string;
  /** Path of the page, e.g. "/blog"; becomes the canonical URL */
  path: string;
  image?: Image;
  /** ISO date; marks the page as an article */
  publishedTime?: string;
};

/** Metadata every page needs: title, description, canonical, Open Graph and Twitter card. */
export function pageMetadata({ title, absoluteTitle, description, path, image, publishedTime }: PageMetaInput): Metadata {
  const images = [image ?? defaultImage];
  const resolvedTitle = absoluteTitle ?? (title ? `${title} - ${site.name}` : site.seo.title);
  const base = { siteName: site.name, locale: "en_US", url: path, title: resolvedTitle, description, images };
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime ? { ...base, type: "article", publishedTime } : { ...base, type: "website" },
    twitter: { card: "summary_large_image", title: resolvedTitle, description, images: images.map((i) => i.url) },
  };
}

/* ---------- Structured data (schema.org JSON-LD) ---------- */

const abs = (path: string) => new URL(path, site.url).toString();
/** Social profile URLs without tracking/query strings */
const cleanUrl = (u: string) => u.split("?")[0].replace(/\/$/, "");

export const orgId = `${site.url}/#organization`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    url: site.url,
    logo: abs(site.logo),
    image: abs(site.ogImage),
    description: site.seo.description,
    email: site.email,
    telephone: site.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mountain View",
      addressRegion: "CA",
      postalCode: "94040",
      addressCountry: "US",
    },
    sameAs: [cleanUrl(site.linkedin), cleanUrl(site.instagram)],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": orgId },
  };
}

export function faqLd(items: { q: string; a: string }[] = faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function blogPostingLd(p: { title: string; excerpt: string; path: string; image: string; datePublished?: string; keywords: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    image: abs(p.image),
    url: abs(p.path),
    mainEntityOfPage: abs(p.path),
    ...(p.datePublished && { datePublished: p.datePublished }),
    keywords: p.keywords.join(", "),
    author: { "@id": orgId },
    publisher: { "@id": orgId },
  };
}

export function serviceLd(s: { name: string; description: string; path: string; offers: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.name,
      itemListElement: s.offers.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o } })),
    },
  };
}
