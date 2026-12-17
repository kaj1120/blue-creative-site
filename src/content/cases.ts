import sizes from "./case-images.json";

/**
 * All case imagery is captured from the live client sites at 2x (1440px viewport, retina),
 * exported by the capture script together with `case-images.json`.
 */
const dims = sizes as unknown as Record<string, [number, number]>;

export type Media = { src: string; w: number; h: number; alt: string; caption?: string };

const img = (file: string, alt: string, caption?: string): Media => {
  const [w, h] = dims[file] ?? [2880, 1800];
  return { src: `/images/cases/${file}`, w, h, alt, caption };
};

export type Block =
  | { type: "text"; n: string; label: string; heading: string; body: string[]; did?: string[] }
  | { type: "image"; media: Media; frame?: "browser" | "card" | "none"; bg?: string }
  | { type: "two-up"; items: Media[]; bg?: string }
  | { type: "scroll"; src: string; alt: string; url?: string; caption?: string; maxWidth?: number; bg?: string; embed?: string }
  | { type: "phone"; media: Media; bg?: string; heading?: string; points?: string[] }
  | { type: "phones"; heading: string; intro?: string; items: Media[]; bg?: string }
  | { type: "quote"; text: string; name: string; role: string; avatar: string }
  | { type: "sites"; heading: string; items: { name: string; url: string; note: string }[] }
  | { type: "outcomes"; items: { title: string; body: string }[] };

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  /** Page <title> (keep it under ~44 characters; " - Blue Creative" is appended); falls back to `title` */
  seoTitle?: string;
  /** Meta description (150–160 characters) when the tagline is too short for one; falls back to `tagline` */
  seoDescription?: string;
  tagline: string;
  cover: Media;
  /** CSS background for the hero media card */
  heroBg: string;
  meta: { label: string; value: string; href?: string }[];
  blocks: Block[];
};

/** `embed` = the site allows iframing (no X-Frame-Options / frame-ancestors), so the frame can switch to the live page */
const scroll = (file: string, alt: string, url: string, caption?: string, embed?: string): Block => ({ type: "scroll", src: `/images/cases/${file}`, alt, url, caption, embed });

export const caseStudies: CaseStudy[] = [
  {
    slug: "advanced-shopify-infrastructure-for-subscription-growth",
    eyebrow: "UFC Ignite · Subscription commerce",
    title: "Advanced Shopify Infrastructure for Subscription Growth",
    seoTitle: "UFC Ignite: Shopify Subscription Platform",
    seoDescription: "How we moved UFC Ignite from WooCommerce to Shopify and rebuilt its subscriptions: a self-service customer portal, subscription logic and automated fulfillment.",
    tagline: "Turning a standard subscription storefront into a commerce system built to scale.",
    cover: img("ufc-hero.jpg", "UFC Ignite storefront, live at ufcignite.com"),
    heroBg: "linear-gradient(135deg, #1a1a1a 0%, #3a0a0f 55%, #c8102e 130%)",
    meta: [
      { label: "Client", value: "UFC Ignite" },
      { label: "Industry", value: "Performance nutrition · DTC" },
      { label: "Services", value: "Shopify development, subscription architecture, customer portal UX, backend automation" },
      { label: "Platform", value: "Shopify, subscription apps, custom integrations" },
      { label: "Live site", value: "ufcignite.com", href: "https://ufcignite.com/" },
    ],
    blocks: [
      {
        type: "text",
        n: "01",
        label: "Overview",
        heading: "A subscription business that had outgrown its setup.",
        body: [
          "UFC Ignite sells chef-made performance meals on a recurring plan, backed by UFC Performance Institute trainers and athletes. The store originally ran on WooCommerce, a setup that worked for day one but not for where the business was heading.",
          "We moved it to Shopify and transformed it into a more scalable commerce system. Beyond storefront design, the project required us to solve for subscription flexibility, backend stability, and operational efficiency.",
        ],
      },
      {
        type: "text",
        n: "02",
        label: "Challenge",
        heading: "Storefront design was the easy part.",
        body: [
          "The original WooCommerce setup relied on off-the-shelf subscription plugins that forced customers into rigid plans and forced the team into manual work: plan changes, skipped weeks and meal swaps all landed in a support inbox instead of the system.",
          "Every promotion also put pressure on the backend. The platform needed to stay reliable during spikes, keep orders and fulfilment in sync, and free the team from repetitive operations.",
        ],
      },
      scroll("ufc-page.jpg", "UFC Ignite storefront, top to bottom", "https://ufcignite.com/", "The live storefront. Hover to pause."),
      {
        type: "text",
        n: "03",
        label: "Approach",
        heading: "One system for customers, orders and operations.",
        body: [
          "We designed a customer portal that gives subscribers real control of their plan, then rebuilt the logic underneath it so that every self-service action flows straight into orders and fulfilment.",
          "Around that core we automated the recurring operational tasks and integrated the backend systems the team already relied on, so the storefront, the subscription engine and daily operations behave as a single platform.",
        ],
        did: [
          "Customer portal UX",
          "Plan, skip & swap flows",
          "Subscription logic",
          "Order & fulfilment sync",
          "Backend integrations",
          "Ops automation",
          "Conversion-focused storefront",
          "Performance optimization",
        ],
      },
      {
        type: "two-up",
        items: [
          img("ufc-champions.jpg", "Crafted for champions: UFC Performance Institute trainers and athletes", "Social proof, straight from the UFC Performance Institute."),
          img("ufc-plan.jpg", "Find the perfect plan: Cut, Maintain and Build plans", "Plan selection built around the customer’s goal."),
        ],
        bg: "#141111",
      },
      {
        type: "text",
        n: "04",
        label: "Outcome",
        heading: "Less manual work. A platform ready for what’s next.",
        body: [
          "Through custom portal UX, automation, and backend system integrations, we helped create a more reliable platform that reduced manual workload and supported long-term growth.",
        ],
      },
      {
        type: "outcomes",
        items: [
          { title: "Unified platform", body: "Storefront, subscriptions and operations run on one connected system instead of a patchwork of apps." },
          { title: "Self-service by default", body: "Subscribers manage plans, skips and swaps on their own, and every change flows into fulfilment automatically." },
          { title: "Built for scale", body: "A backend that stays stable through promotions and keeps working as the catalogue and customer base grow." },
        ],
      },
    ],
  },

  {
    slug: "shipiep-shipping-platform",
    eyebrow: "Shipiep · Intertrans Express Padala · Logistics platform",
    title: "US to Philippines Shipping Platform",
    seoTitle: "Shipiep: US–Philippines Shipping Platform",
    seoDescription: "How we turned a padala air-cargo service into one system: instant quotes, online booking with labels, parcel tracking and the warehouse back office behind it.",
    tagline: "Turning a branch-and-phone padala service into one system: instant quotes, online booking with instant labels, tracking, and the warehouse back office behind them.",
    cover: img("shipiep-hero.jpg", "Shipiep homepage: ship from the US to the Philippines"),
    heroBg: "linear-gradient(135deg, #0d1b4d 0%, #1f3fa8 60%, #f5c518 150%)",
    meta: [
      { label: "Client", value: "Shipiep (Intertrans Express Padala)" },
      { label: "Industry", value: "Logistics · US–Philippines air cargo" },
      { label: "Services", value: "Brand & web design, quote engine, booking flow, tracking, agent portal, operations back office" },
      { label: "Platform", value: "Custom web platform" },
      { label: "Live site", value: "shipiep.com", href: "https://www.shipiep.com/" },
    ],
    blocks: [
      {
        type: "text",
        n: "01",
        label: "Overview",
        heading: "A padala service, rebuilt as a platform.",
        body: [
          "Shipiep is the consumer brand of Intertrans Express Padala, backed by Intertrans Express, a freight forwarder operating since 1999. Families across the US use it to send padala, parcels for loved ones, to the Philippines by air through a consolidation hub in Alhambra, California.",
          "We designed and built shipiep.com as the operating front of the business: customers price a parcel, book it, print a label and follow it home without visiting a branch or calling the office.",
        ],
      },
      {
        type: "text",
        n: "02",
        label: "Challenge",
        heading: "Every shipment started with a phone call.",
        body: [
          "Quotes, bookings and status questions ran through the office and partner agents. Pricing depends on chargeable weight, origin state, destination province and how the parcel reaches the hub, so a customer couldn’t know the cost until someone worked it out for them.",
          "The service needed to work for customers anywhere in the US, not only those near the warehouse, and stay simple enough for first-time shippers sending a box home.",
        ],
      },
      { type: "image", media: img("shipiep-quote.jpg", "Quick Fee Estimate: origin state, destination province, drop-off option, weight and dimensions, with the estimated fee", "Instant estimates. Chargeable weight, route and drop-off option priced in one step, with a direct path into booking."), frame: "browser", bg: "#f4f4f4" },
      {
        type: "text",
        n: "03",
        label: "Approach",
        heading: "One flow from quote to doorstep.",
        body: [
          "We mapped the shipment end to end, from the first price check to delivery in the Philippines, and turned each step into part of a single system.",
          "A quote engine prices parcels on chargeable weight (dimensional or actual, whichever is higher) for every US state and Philippine region. A six-step booking flow takes the customer from addresses to payment and generates the shipping label instantly. Parcels reach the hub by UPS from anywhere in the US or by drop-off, and customers track them across eight milestones, up to 25 tracking numbers at once. Partner agents work from their own portal, and the operations team runs every order from one management panel.",
        ],
        did: [
          "Brand & web design",
          "Quote engine",
          "Chargeable-weight pricing",
          "6-step booking flow",
          "Address verification",
          "Online payment",
          "Instant label generation",
          "8-milestone tracking",
          "Agent portal",
          "Operations panel",
          "Barcode scan in & out",
          "Cargo manifests",
          "Shipping guides & promos",
        ],
      },
      { type: "image", media: img("shipiep-booking.jpg", "Create Shipment: six steps from shipping details to confirmation", "The booking flow. Shipping details, package, service, charges, payment and confirmation, with the label generated at the end."), frame: "browser", bg: "#f4f4f4" },
      {
        type: "phones",
        heading: "Built for the phone in your pocket",
        intro: "Pricing, booking and tracking all work on a phone, from the hero to the last step of checkout.",
        items: [
          img("shipiep-home-mobile.jpg", "Shipiep mobile homepage with Create Shipment and tracking", "01 · Start or track a shipment"),
          img("shipiep-quote-mobile.jpg", "Quick Fee Estimate on mobile", "02 · Price it first"),
          img("shipiep-wizard-mobile.jpg", "Create Shipment steps on mobile", "03 · Book in six steps"),
        ],
        bg: "#ffffff",
      },
      {
        type: "text",
        n: "04",
        label: "Behind the counter",
        heading: "The warehouse runs on the same system.",
        body: [
          "Every online booking lands in Shipiep Managepanel, the operations back office we built for the team. Orders can be filtered by order, UPS or partner tracking number, agent, pickup method, order status and payment status, then exported, batch-printed or grouped into a cargo manifest in a few clicks.",
          "At the warehouse, staff scan parcels in and out with a barcode scanner. Each scan updates the order on the spot, which is what moves the customer’s tracking forward, while UPS shipments, master shipments, promo codes and customer emails are managed alongside the orders.",
        ],
      },
      { type: "image", media: img("shipiep-admin-list.jpg", "Shipiep Managepanel order list with filters and batch actions: export, batch print, cargo manifest, payment and logistics status updates", "The order list. Filters for every identifier and status, and batch actions for printing, manifests and status updates."), frame: "card", bg: "#f4f4f4" },
      { type: "image", media: img("shipiep-admin-scan.jpg", "Scan In & Out: inbound and outbound scanning by order, UPS or partner number, one by one or in batches", "Scan in & out. A barcode scan submits itself and updates the order, one parcel at a time or in batches."), frame: "card", bg: "#f4f4f4" },
      scroll("shipiep-page.jpg", "shipiep.com, live site", "https://www.shipiep.com/", "shipiep.com, live. Hover to pause, or open it live inside the frame.", "https://www.shipiep.com/"),
      {
        type: "text",
        n: "05",
        label: "Outcome",
        heading: "A shipping counter that never closes.",
        body: [
          "Customers can now price, book, pay and track a shipment on their own, at any hour and from any state. Agents and the warehouse team work from the same system, so a booking made online is the same record that gets scanned, manifested and flown.",
        ],
      },
      {
        type: "outcomes",
        items: [
          { title: "Self-service booking", body: "Quote, book, pay and print a label online, with no branch visit and no phone call." },
          { title: "Transparent pricing", body: "Customers see the estimated fee and the chargeable weight behind it before they pack." },
          { title: "One system, front to back", body: "Bookings, payments, warehouse scans and manifests share one record, so tracking updates come from the work itself." },
        ],
      },
    ],
  },

  {
    slug: "website-design-branding-landing-page",
    eyebrow: "California Securities, K&S Logistics, Enova Science, Shipiep, Memorytone · Corporate web",
    title: "Website & Visual Identity",
    seoTitle: "Corporate Website Design & Visual Identity",
    seoDescription: "Corporate websites and visual identities for California Securities, K&S Logistics, Enova Science, Shipiep and Memorytone, from first concept to launch.",
    tagline: "Full-service corporate websites, from the first creative concept to official launch.",
    cover: img("calsec-hero.jpg", "California Securities website, live at californiasec.com"),
    heroBg: "linear-gradient(135deg, #0a1240 0%, #1512b7 60%, #6d5cff 130%)",
    meta: [
      { label: "Clients", value: "California Securities, K&S Logistics, Enova Science, Shipiep, Memorytone" },
      { label: "Industry", value: "Financial services · Logistics · Manufacturing · Consumer" },
      { label: "Services", value: "Brand visual identity, website design, landing pages, responsive build" },
      { label: "Deliverables", value: "Identity system, corporate site, landing pages, brand guidelines" },
      { label: "Live site", value: "californiasec.com", href: "https://californiasec.com/" },
    ],
    blocks: [
      {
        type: "text",
        n: "01",
        label: "Overview",
        heading: "Corporate websites that sound like the company behind them.",
        body: [
          "We executed a full-service corporate website development, spanning from initial creative concept to official launch. Leveraging existing brand assets, we accurately captured the core of the client’s business to craft a distinctive visual experience.",
          "Whether it’s a high-tech startup or a sophisticated corporate entity, we deliver precise design expressions tailored to specific industry tracks.",
        ],
      },
      {
        type: "sites",
        heading: "Five brands, five launches",
        items: [
          { name: "California Securities", url: "https://californiasec.com/", note: "Capital markets advisory" },
          { name: "K&S Logistics", url: "https://ks5pl.com/", note: "Logistics & fulfilment network" },
          { name: "Enova Science", url: "https://enovascience.com/", note: "cGMP supplement manufacturer" },
          { name: "Shipiep", url: "https://shipiep.com/", note: "US to Philippines shipping" },
          { name: "Memorytone", url: "https://memorytone.com/", note: "Framed CD player, DTC store" },
        ],
      },
      {
        type: "text",
        n: "02",
        label: "Challenge",
        heading: "Corporate doesn’t have to mean generic.",
        body: [
          "Each client came with real credibility and a website that didn’t show it: template layouts, stock imagery and messaging written for insiders. In their markets, that first impression decides whether a prospect books a call.",
          "The brief was the same every time. Keep what the brand already owned, sharpen it into a system, and build a site that explains a complex business in one scroll.",
        ],
      },
      scroll("calsec-page.jpg", "californiasec.com, live site", "https://californiasec.com/", "California Securities, live at californiasec.com. Hover to pause, or open it live inside the frame.", "https://californiasec.com/"),
      {
        type: "two-up",
        items: [
          img("ks-hero.jpg", "K&S Logistics and Fulfillment Network homepage", "K&S Logistics. A dark, cinematic identity for a fulfilment network."),
          img("shipiep-hero.jpg", "Shipiep homepage: ship from the US to the Philippines", "Shipiep. A conversion-first landing page with a live quote flow."),
        ],
      },
      {
        type: "text",
        n: "03",
        label: "Approach",
        heading: "Identity first, then a site that carries it.",
        body: [
          "We start with a brand audit and a positioning workshop, then refine the identity into a working system: logo usage, typography, colour and a layout grid that works from a pitch deck to a billboard.",
          "The website is designed on that system, with copy structured around what each audience needs to know, and built responsive with a CMS so the team can keep it current without a designer.",
        ],
        did: [
          "Brand audit",
          "Positioning",
          "Logo refinement",
          "Type & colour system",
          "Website design",
          "Landing pages",
          "Responsive build",
          "Brand guidelines",
        ],
      },
      {
        type: "two-up",
        items: [
          img("enova-hero.jpg", "Enova Science homepage: USA nutraceutical & supplement contract manufacturer", "Enova Science. Certifications and capabilities up front for B2B buyers."),
          img("memorytone-hero.jpg", "Memorytone homepage: The CD Player, Framed", "Memorytone. A Shopify store where the product is the whole story."),
        ],
      },
      scroll("shipiep-page.jpg", "shipiep.com, live site", "https://shipiep.com/", "Shipiep, live at shipiep.com. Hover to pause, or open it live inside the frame.", "https://shipiep.com/"),
      { type: "image", media: img("calsec-why.jpg", "California Securities: why clients choose us", "California Securities. Editorial colour blocks instead of stock-photo corporate."), frame: "card", bg: "#f4f4f4" },
      {
        type: "quote",
        text: "I was blown away by the website design and branding package Blue Creative delivered. Since the launch, we’ve received an incredible amount of praise from our customers specifically about the design quality.",
        name: "Sean",
        role: "Founder of K&S Logistics",
        avatar: "/images/avatar-sean.png",
      },
      {
        type: "text",
        n: "04",
        label: "Outcome",
        heading: "A distinctive presence, launched on schedule.",
        body: [
          "Every site shipped with a complete identity system behind it, so the brand looks the same on the website, in proposals and on social. Clients report the design quality is the first thing their own customers comment on.",
        ],
      },
      {
        type: "outcomes",
        items: [
          { title: "One system", body: "Identity, website and collateral share the same type, colour and grid, so nothing looks improvised." },
          { title: "Clear story", body: "Complex services explained in a single scroll, written for the buyer rather than the insider." },
          { title: "Owned by the team", body: "CMS-backed pages the client updates in-house, without waiting on an agency." },
        ],
      },
    ],
  },

  {
    slug: "aurcore-shopify-ecommerce",
    eyebrow: "AurCore · B2B hardware e-commerce",
    title: "Shopify Store Design & Build for B2B Hardware",
    seoTitle: "AurCore: Shopify Store for B2B Hardware",
    tagline: "End-to-end Shopify design, content and media for a data-center switch brand, launched before the holiday deadline.",
    cover: img("aurcore-hero.jpg", "AurCore Shopify storefront, live at shop.aurcore.net"),
    heroBg: "linear-gradient(135deg, #061a3a 0%, #0a3eff 65%, #7bb4ff 140%)",
    meta: [
      { label: "Client", value: "AurCore Technology" },
      { label: "Industry", value: "Networking hardware · B2B" },
      { label: "Services", value: "Store design, Shopify deployment, product page content, product media" },
      { label: "Platform", value: "Shopify" },
      { label: "Live site", value: "shop.aurcore.net", href: "https://shop.aurcore.net/" },
    ],
    blocks: [
      {
        type: "text",
        n: "01",
        label: "Overview",
        heading: "A complete Shopify store, from product data to live launch.",
        body: [
          "AurCore builds 100G AI data-center switches and enterprise networking gear. They needed a storefront that could sell technical hardware online, and they needed it before the holiday season.",
          "In this project we executed a full-service design and deployment of a Shopify store. Using provided product data and assets, we transitioned the project from concept to live launch under a highly condensed schedule.",
        ],
      },
      {
        type: "text",
        n: "02",
        label: "Challenge",
        heading: "Sell a data-center switch the way you’d sell a product people love.",
        body: [
          "Networking hardware is bought on specifications, but nobody reads a spec sheet on a homepage. The store had to make dense technical products feel premium and easy to compare, and support pre-orders for units that were still shipping.",
          "The timeline left no room for a long design phase. Design, content and build had to happen in parallel.",
        ],
      },
      { type: "image", media: img("aurcore-selector.jpg", "Smart product selector: find your perfect network switch", "A six-question product selector that matches buyers to the right switch."), frame: "browser" },
      {
        type: "text",
        n: "03",
        label: "Approach",
        heading: "Architecture, content and media, built as one sprint.",
        body: [
          "We structured the catalogue around how buyers actually shop: industrial, enterprise and data-center switches, with accessories and a partner track. Product pages lead with rendered hero media and highlights, and keep the full specification table one scroll away.",
          "Alongside the build we produced the product content and media for every page, from feature sections for the networking operating system to pre-order flows, so the store launched complete rather than as a shell.",
        ],
        did: [
          "Store architecture",
          "Collection & PDP design",
          "Spec tables & highlights",
          "Pre-order flow",
          "Product content",
          "Hero renders & media",
          "Theme build",
          "Launch QA",
        ],
      },
      {
        type: "two-up",
        items: [
          img("aurcore-bestsellers.jpg", "Best sellers: AurCore managed switches", "Best sellers, with pricing and partner discounts in place at launch."),
          img("aurcore-solutions.jpg", "Featured solutions and the AurCore networking operating system", "Solution tracks and the AurCore NOS feature section, written and produced alongside the build."),
        ],
        bg: "#f4f4f4",
      },
      scroll("aurcore-page.jpg", "shop.aurcore.net, live store", "https://shop.aurcore.net/", "The live store, shop.aurcore.net. Hover to pause."),
      {
        type: "quote",
        text: "They not only designed a beautiful Shopify store but executed the entire process in record time. We were stressed about making the holiday season deadline, but their high efficiency and premium service ensured we launched successfully and captured peak sales.",
        name: "Leo",
        role: "CEO of Aurcore Technology",
        avatar: "/images/avatar-leo.png",
      },
      {
        type: "text",
        n: "04",
        label: "Outcome",
        heading: "Launched in record time, in time for peak season.",
        body: [
          "The store went live ahead of the holiday deadline with its full catalogue, content and media in place, and captured the peak-season demand the client had been counting on.",
        ],
      },
      {
        type: "outcomes",
        items: [
          { title: "Deadline met", body: "Concept to live launch on a highly condensed schedule, without cutting the scope." },
          { title: "Complete at launch", body: "Every product page shipped with content, media and specifications, not placeholders." },
          { title: "Premium by design", body: "Technical hardware presented with the clarity and polish of a consumer brand." },
        ],
      },
    ],
  },

  {
    slug: "paira-ai-mobile-app",
    eyebrow: "Paira · AI-powered matching app",
    title: "AI Matching App: Product Architecture & UX/UI",
    seoTitle: "Paira: AI Matching App Product & UX Design",
    tagline: "Zero-to-one product architecture and UX/UI for an AI matching app that brings the next key person into your life.",
    cover: img("paira-cover.jpg", "Paira 2.0: bring the next key person to your life"),
    heroBg: "linear-gradient(135deg, #161616 0%, #0a0a0a 100%)",
    meta: [
      { label: "Client", value: "Paira" },
      { label: "Industry", value: "Social networking · AI" },
      { label: "Services", value: "Product architecture, UX/UI design, design system, handoff & iteration" },
      { label: "Scope", value: "Start-up 0→1 · iOS" },
      { label: "Live site", value: "waitlist.paira.org", href: "https://waitlist.paira.org" },
    ],
    blocks: [
      {
        type: "text",
        n: "01",
        label: "Overview",
        heading: "From a concept to a market-ready app.",
        body: [
          "Paira matches founders, builders and collaborators through an AI assistant instead of a swipe deck. The team came to us with a vision and an early concept.",
          "We handled the end-to-end design of this product, from initial architecture to final execution, working closely with the startup’s in-house designers to ensure a seamless workflow from start to finish.",
        ],
      },
      {
        type: "phones",
        heading: "Post a request with AI",
        intro: "The flagship flow. One tap on the yellow button, a few chips, and the assistant turns a vague ask into a posted request with the right people already invited.",
        items: [
          img("app-ai-home.jpg", "AI home: I’m looking for help / I want to help others", "01 · Choose an intent"),
          img("app-ai-intent.jpg", "What do you need help with? Chips for interview prep, resume review, job application", "02 · Say what you need"),
          img("app-ai-clarify.jpg", "The assistant asks a clarifying question with quick-answer chips", "03 · Answer three quick questions"),
          img("app-ai-draft.jpg", "Drafted request: title, description, request type, industry, location, reward", "04 · Review the drafted request"),
          img("app-ai-helpers.jpg", "Matched helpers with the reason each one fits", "05 · Meet the matched helpers"),
          img("app-ai-selected.jpg", "Helpers selected, Send Invites enabled", "06 · Invite them in one tap"),
        ],
        bg: "#ffffff",
      },
      {
        type: "text",
        n: "02",
        label: "Challenge",
        heading: "Make an AI conversation feel like the product, not a feature.",
        body: [
          "The core interaction is a request typed in plain language, answered with real people and matching opportunities. That had to feel fast and trustworthy, while profiles, requests and networking flows stayed coherent around it.",
          "The audience is Gen Z. The interface had to look like something they would actually open twice.",
        ],
      },
      {
        type: "text",
        n: "03",
        label: "Approach",
        heading: "Architecture first, then every screen.",
        body: [
          "We mapped the product before drawing it: the request-to-match loop, profiles, networking requests and the assistant that ties them together. Only then did we design the screens, so the AI conversation, the people cards and the follow-up actions share one logic.",
          "The visual system is dark by default with a single accent, built as components so the in-house team could extend it. We iterated with the founders in short cycles until the app was ready for engineering.",
        ],
        did: [
          "Product architecture",
          "User flows",
          "AI conversation UX",
          "Profile & request design",
          "Visual language",
          "Component library",
          "Prototype",
          "Engineering handoff",
        ],
      },
      {
        type: "phones",
        heading: "The rest of the product",
        intro: "Four tabs around the assistant: your requests, daily picks to help with, conversations and meetings, and a profile that earns points.",
        items: [
          img("app-hub.jpg", "Request Hub: my requests and the ones I’m helping with", "Request Hub"),
          img("app-explore.jpg", "Your Daily Picks: requests matched to my skills by AI", "Daily Picks"),
          img("app-request.jpg", "Request detail with status timeline and helpers", "Request detail"),
          img("app-chatlist.jpg", "Chat list with upcoming meetings and activities", "Chat"),
          img("app-chat.jpg", "A 1:1 conversation after a match", "Conversation"),
          img("app-profile.jpg", "Profile with points, boost and recommendations", "Profile"),
        ],
        bg: "#ffffff",
      },
      scroll("paira-page.jpg", "waitlist.paira.org, landing page", "https://waitlist.paira.org", "The launch landing page, waitlist.paira.org. Hover to pause, or open it live inside the frame.", "https://waitlist.paira.org/"),
      {
        type: "quote",
        text: "We initially hired them for the UX/UI design of our new AI mobile app, but they provided so much more than expected. They took our concept from ‘zero to one’ flawlessly, optimizing the entire product architecture. Their service truly exceeded our expectations.",
        name: "Nick",
        role: "Co-Founder of Paira",
        avatar: "/images/avatar-nick.jpg",
      },
      {
        type: "text",
        n: "04",
        label: "Outcome",
        heading: "Zero to one, without the detours.",
        body: [
          "Paira left with a complete product architecture, a polished interface and a design system its own team keeps building on. The app is live on the App Store, with the core experience validated before a line of production code was written.",
        ],
      },
      {
        type: "outcomes",
        items: [
          { title: "Coherent product", body: "One architecture connecting the assistant, profiles and requests, instead of a set of disconnected screens." },
          { title: "Distinct look", body: "A dark, Gen Z visual language the brand now uses across app and marketing." },
          { title: "Ready to build", body: "A component library and prototype handed off to engineering, with the in-house designers fully onboarded." },
        ],
      },
    ],
  },

  {
    slug: "custom-order-management-system",
    eyebrow: "Confidential client · Enterprise OMS",
    title: "Custom Order Management System (OMS)",
    tagline: "Zero-to-one design and architecture for an enterprise-grade Order Management System, delivered with a global development team.",
    cover: { src: "/images/cases/oms-screens.png", w: 1816, h: 1105, alt: "OMS interface screens" },
    heroBg: "linear-gradient(135deg, #12122a 0%, #2d2b8f 60%, #8f8bff 140%)",
    meta: [
      { label: "Client", value: "Confidential (internal enterprise software)" },
      { label: "Industry", value: "Operations · B2B" },
      { label: "Services", value: "System architecture, UX/UI design, design system, project management" },
      { label: "Engagement", value: "MVP to ongoing iterations" },
    ],
    blocks: [
      {
        type: "text",
        n: "01",
        label: "Overview",
        heading: "A custom OMS, from zero to a platform teams run on every day.",
        body: [
          "We provided a zero-to-one, full-service implementation of a custom Order Management System. Our scope covered everything from scalable system architecture and intuitive UX/UI design to detailed project management and coordination with global development teams.",
          "The project has undergone multiple iterations, continuously adding new features based on evolving needs, proving our ability to deliver and sustain critical, high-efficiency operational platforms.",
        ],
      },
      {
        type: "text",
        n: "02",
        label: "Challenge",
        heading: "Operational software is where good UX usually goes to die.",
        body: [
          "An OMS touches every order, every role and every exception in the business. The logic is dense, the users are power users, and the cost of a confusing screen is paid many times a day.",
          "It also had to be built by a development team spread across time zones, which meant the design had to be precise enough to act as the specification.",
        ],
      },
      { type: "image", media: { src: "/images/cases/oms-flow.png", w: 1968, h: 1381, alt: "OMS information architecture and flow map" }, frame: "card", bg: "#f4f4f4" },
      {
        type: "text",
        n: "03",
        label: "Approach",
        heading: "Map the system, build the language, then design every screen.",
        body: [
          "We started with the architecture: entities, roles, states and the flows between them, mapped end to end before any interface work. That map became the shared reference for the client, our designers and the engineering team.",
          "On top of it we built a design system for dense operational UI, from typography and colour to tables, filters, modals and status patterns, and then designed the screens themselves. Terminology was treated as UX: renaming a confusing term can align an interface with the real system logic faster than any redesign.",
        ],
        did: [
          "System architecture",
          "Entity & flow mapping",
          "Role-based UX",
          "Design system",
          "Screen design",
          "Dev specification",
          "Global team coordination",
          "Iteration planning",
        ],
      },
      {
        type: "two-up",
        items: [
          { src: "/images/cases/oms-system.png", w: 1609, h: 1315, alt: "OMS design system: typography, colour and components" },
          { src: "/images/cases/oms-screens.png", w: 1816, h: 1105, alt: "OMS screens and wireframes" },
        ],
        bg: "#f4f4f4",
      },
      {
        type: "text",
        n: "04",
        label: "Outcome",
        heading: "From MVP through several iterations in a matter of months.",
        body: [
          "The platform moved from MVP through several iterations in months and is in daily use. We maintain an ongoing partnership focused on continuous updates and feature enhancement. Due to the internal nature of the software, specific details are confidential and available on request.",
        ],
      },
      {
        type: "outcomes",
        items: [
          { title: "Fast to MVP", body: "Architecture-first design let engineering start building while screens were still being finalized." },
          { title: "Built to evolve", body: "A design system and flow map that absorb new features without a redesign." },
          { title: "Ongoing partnership", body: "Continuous updates and enhancements, iteration after iteration." },
        ],
      },
    ],
  },
];

export function getCase(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCase(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
