export type Project = {
  slug: string;
  title: string;
  cardTitle: string;
  tags: string[];
  cover: string;
  coverW: number;
  coverH: number;
  link?: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "advanced-shopify-infrastructure-for-subscription-growth",
    title: "Advanced Shopify Infra for Subscription",
    cardTitle: "Advanced Shopify Infra for Subscription",
    tags: ["Shopify", "Subscription", "Backend", "Automation"],
    cover: "/images/cases/ufc-hero.jpg",
    coverW: 2880,
    coverH: 1800,
    link: "https://ufcignite.com/",
    description:
      "We empowered the client to evolve their standard setup into a high-performance, customized subscription commerce system. By harmonizing customer experience with complex backend logic and operational workflows, we delivered a unified platform designed for seamless scale and long-term reliability.",
  },
  {
    slug: "shipiep-shipping-platform",
    title: "US to Philippines Shipping Platform",
    cardTitle: "Shipping Platform",
    tags: ["Logistics", "Booking", "Tracking", "Web App"],
    cover: "/images/cases/shipiep-hero.jpg",
    coverW: 2880,
    coverH: 1800,
    link: "https://www.shipiep.com/",
    description:
      "A self-service platform and warehouse back office for a US to Philippines air cargo service: instant quotes, online booking with instant labels, eight-milestone tracking, barcode scanning and cargo manifests.",
  },
  {
    slug: "website-design-branding-landing-page",
    title: "Website & VI",
    cardTitle: "Website & VI",
    tags: ["Website", "Branding", "Landing Page"],
    cover: "/images/cases/calsec-cover.jpg",
    coverW: 2880,
    coverH: 1800,
    link: "https://californiasec.com/",
    description:
      "Starting a new brand or looking to modernize an existing one? We offer a range of brand VI and web design packages, and have successfully served over a dozen clients. Whatever your needs, you'll consult one-on-one with a brand design expert to craft a custom solution.",
  },
  {
    slug: "aurcore-shopify-ecommerce",
    title: "Shopify Store Design & Build for B2B Hardware",
    cardTitle: "Ecommerce All-in-One",
    tags: ["Shopify", "E-commerce"],
    cover: "/images/cases/aurcore-hero.jpg",
    coverW: 2880,
    coverH: 1800,
    link: "https://shop.aurcore.net/",
    description:
      "In this typical e-commerce project, we executed a full-service design and deployment of a Shopify store. Using provided product data and assets, we transitioned the project from concept to live launch under a highly condensed schedule.",
  },
  {
    slug: "paira-ai-mobile-app",
    title: "AI Matching App: Product Architecture & UX/UI",
    cardTitle: "Mobile App Dev",
    tags: ["AI Native", "Mobile", "UX/UI"],
    cover: "/images/cases/paira-cover.jpg",
    coverW: 2880,
    coverH: 1800,
    link: "https://waitlist.paira.org",
    description:
      "We handled the end-to-end design of this product, from initial architecture to final execution. We worked closely with the startup's in-house designers to ensure a seamless workflow from start to finish.",
  },
  {
    slug: "custom-order-management-system",
    title: "Custom Order Management System (OMS)",
    cardTitle: "Custom OMS",
    tags: ["ToB", "OMS"],
    cover: "/images/project-web-app.jpg",
    coverW: 1920,
    coverH: 1080,
    description:
      "Partnered with a global development team to deliver the end-to-end architecture and UI design for a complex, enterprise-level OMS. Successfully transitioned from MVP through several iterations in a matter of months. We maintain an ongoing partnership focused on continuous updates and feature enhancement. Due to the internal nature of the software, specific details are confidential—further information is available upon request.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Cards shown in the homepage "Recent Deliveries" carousel */
export const recentDeliveries = [
  { src: "/images/recent-deliveries.jpg", href: "/projects", alt: "Recent deliveries" },
  { src: "/images/cases/ufc-hero.jpg", href: "/projects/advanced-shopify-infrastructure-for-subscription-growth", alt: "Advanced Shopify Infrastructure for Subscription Growth" },
  { src: "/images/cases/calsec-carousel.jpg", href: "/projects/website-design-branding-landing-page", alt: "Website & Visual Identity" },
  { src: "/images/cases/aurcore-hero.jpg", href: "/projects/aurcore-shopify-ecommerce", alt: "Shopify Store Design & Build for B2B Hardware" },
  { src: "/images/cases/paira-cover.jpg", href: "/projects/paira-ai-mobile-app", alt: "AI Matching App: Product Architecture & UX/UI" },
];
