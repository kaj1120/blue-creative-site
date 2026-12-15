export const site = {
  name: "Blue Creative",
  tagline: "More than Agency",
  url: "https://bluecreativeus.com",
  /** Home page <title> and default meta description (other pages set their own in their page.tsx) */
  seo: {
    title: "Blue Creative – Shopify, Custom Systems & Web Development Agency",
    description:
      "Blue Creative designs and builds Shopify stores, web and mobile apps, and custom order and subscription systems, plus brand identity and technical SEO & GEO.",
  },
  /** Square logo used in structured data */
  logo: "/images/bc-mark.png",
  /** Default social share image (1200×630) */
  ogImage: "/og-default.png",
  /** Google Analytics 4 measurement ID (same property the Framer site reported to). Loaded on production builds only. */
  gaId: "G-6SB2DDZ70N",
  description:
    "Orders, shipping, subscriptions and reconciliation shouldn’t run on spreadsheets and inboxes. We map how your business actually works and build it into one connected system, with the storefront, brand and website on top.",
  email: "info@bluecreativeus.com",
  phone: "+1 (734)358-8173",
  phoneHref: "tel:+17343588173",
  contactPhone: "+1 734-358-8173",
  address: "Mountain View, CA, 94040",
  linkedin: "https://www.linkedin.com/company/blue-creative-us/?viewAsMember=true",
  instagram: "https://www.instagram.com/bluecreativeus?utm_source=qr",
  year: 2026,
};

export const nav = [
  { label: "Cases", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export const footerNav = [
  { label: "Cases", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Operations Systems", href: "/services/operations-systems" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/contact" },
];

export const footerLegal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const heroTags = [
  "Ops Automation",
  "System Integration",
  "OMS",
  "Subscriptions",
  "SEO & GEO",
  "Web Design",
  "App Develop",
  "E-commerce",
  "Replatform",
  "Brand Identity",
  "Redesign",
];

export const clients = [
  { name: "Aurcore", src: "/logos/aurcore.png", w: 1169, h: 164 },
  { name: "Label Bridge", src: "/logos/label-bridge.png", w: 963, h: 219 },
  { name: "Golden State Tech", src: "/logos/golden-state-tech.png", w: 1600, h: 261 },
  { name: "California Securities", src: "/logos/california-securities.png", w: 1600, h: 253 },
  { name: "UFC Ignite", src: "/logos/ufc-ignite.png", w: 1600, h: 216 },
  { name: "K&S Logistics", src: "/logos/ks-logistics.png", w: 1108, h: 268 },
];

export const services = [
  {
    title: "Operations Systems & Integrations",
    href: "/services/operations-systems",
    body: "We turn manual, spreadsheet-driven operations into connected systems, so orders, fulfillment, subscriptions and finance run on software instead of on people.",
    icon: "system",
    points: [
      { label: "Orders", text: "Custom OMS and multi-channel order aggregation" },
      { label: "Fulfillment", text: "Fulfillment sync, warehouse / 3PL integration and shipment tracking" },
      { label: "Subscriptions", text: "Subscription logic, self-service customer portal, skips and swaps" },
      { label: "Finance", text: "Automated reconciliation of Shopify and Stripe payouts with QuickBooks or Xero" },
    ],
  },
  {
    title: "Brand Strategy & Identity",
    body: "Strategic identities that communicate your story clearly, setting your brand apart and building authentic connections with your audience.",
    icon: "strategy",
  },
  {
    title: "Web & Mobile Development",
    body: "User-centric, responsive websites designed for smooth navigation, compelling visuals, and optimized conversion.",
    icon: "mobile",
  },
  {
    title: "Technical SEO & GEO",
    body: "Data-driven SEO and GEO strategies designed to maximize visibility across search engines and AI platforms, capture qualified traffic, and secure a competitive advantage.",
    icon: "chart",
  },
  {
    title: "E-commerce Solution",
    body: "Shopify stores built to convert, from storefront design and product content to subscriptions, checkout and the backend integrations behind them.",
    icon: "box",
  },
] as const;

export const chat = [
  { side: "left", text: "Just saw the first draft - this is 🔥🔥🔥" },
  { side: "right", text: "Yes! So glad you like it. Want me to prep a second direction too?" },
  { side: "left", text: "That would be amazing. You're killing it." },
  { side: "right", text: "Already on it. You'll have it by tomorrow afternoon." },
] as const;

export const presenceTags = [
  "+3k Downloads",
  "+100 Countries",
  "+30k Followers",
  "+240k Likes",
  "+1M Impressions",
];

export const workflow = [
  { n: "01", title: "Process Mapping", body: "We map how orders, inventory, shipping, subscriptions and money actually move today, spreadsheets and workarounds included." },
  { n: "02", title: "System Modeling", body: "We turn that map into a system design: entities, roles, states and rules, plus the screens people will use, agreed before anything is built." },
  { n: "03", title: "Integration & Build", body: "We build the system and connect it to the tools you already run, like Shopify, Stripe, your 3PL and QuickBooks or Xero, replacing manual steps with automation." },
  { n: "04", title: "Launch & Iterate", body: "We launch in stages, watch the data, and keep improving the system as your volume, channels and team grow." },
];

/** Counters animate from `from` to `to`, exactly like the original (5→20, 1→3, 88→100). */
export const stats = [
  { from: 5, to: 20, suffix: "+", label: "Completed Projects" },
  { from: 1, to: 3, suffix: "+", label: "Years of Experience" },
  { from: 88, to: 100, suffix: "%", label: "Happy Clients" },
];

export const conversion = { from: 40, to: 85 };

export const team = {
  name: "Jasper Ji",
  role: "Co-Founder",
  photo: "/images/jasper-ji.jpg",
  roster: ["4 Developers", "2 Designers", "2 Project Managers"],
};

export const testimonials = [
  {
    name: "Leo",
    role: "CEO of Aurcore Technology",
    avatar: "/images/avatar-leo.png",
    quote:
      "They not only designed a beautiful Shopify store but executed the entire process in record time. We were stressed about making the holiday season deadline, but their high efficiency and premium service ensured we launched successfully and captured peak sales.",
  },
  {
    name: "Sean",
    role: "Founder of K&S Logistics",
    avatar: "/images/avatar-sean.png",
    quote:
      "I was blown away by the website design and branding package Blue Creative delivered. Since the launch, we’ve received an incredible amount of praise from our customers specifically about the design quality.",
  },
  {
    name: "Nick",
    role: "Co-Founder of Paira",
    avatar: "/images/avatar-nick.jpg",
    quote:
      "We initially hired them for the UX/UI design of our new AI mobile app, but they provided so much more than expected. They took our concept from 'zero to one' flawlessly, optimizing the entire product architecture. Their service truly exceeded our expectations.",
  },
];

export const pricing = {
  note: "*Prices listed are estimates based on typical project scopes. For a precise quote, please",
  subscription: {
    title: "Subscription",
    body: "Ideal for brands that need regular creative, design, or dev work.",
    /** original counts $4,999 down to $3,000 */
    priceFrom: 4999,
    price: 3000,
    per: "/month",
    included: [
      "X number of hours per month",
      "Priority turnaround",
      "Flexible scope (design, dev, SEO)",
      "Direct access to your creative team",
      "Weekly planning & check-ins",
    ],
    cta: "Start Monthly Plan",
  },
  project: {
    title: "Per Project",
    badge: "Popular Starter",
    body: "Perfect for brands that need a full-service launch, a one-off redesign, or a focused creative sprint.",
    from: "From",
    /** original counts $1,999 down to $999 */
    priceFrom: 1999,
    price: 999,
    included: [
      "Fixed scope, timeline & deliverables",
      "One-time fee based on scope",
      "Full focus on a single goal (e.g. launch, rebrand)",
      "Dedicated team for your project",
      "Clear milestones & approvals",
    ],
    popular: [
      { name: "Landing Page", price: "from $999" },
      { name: "Full Website", price: "from $2999" },
      { name: "Branding Package", price: "from $1999" },
      { name: "Packaging Design", price: "from $1499" },
      { name: "Operations System", price: "custom quote" },
    ],
    cta: "Get a Custom Quote",
    ctaNote: "We’ll tailor the quote to your timeline, goals, and budget.",
  },
};

export const faq = [
  {
    q: "How long does a typical project take?",
    a: "It depends on the scope. A landing page might take 2–3 weeks, while a full branding and website package could take 6–10. We’ll give you a clear timeline before we begin.",
  },
  {
    q: "What if I don’t know exactly what I need?",
    a: "No problem. We’ll help you figure it out. Whether it’s a quick call or a deeper discovery session, we’ll guide you through it.",
  },
  {
    q: "Can you connect Shopify with our warehouse / 3PL?",
    /** also shown on the operations systems page */
    ops: true,
    a: "Yes. We connect Shopify to your warehouse or 3PL through their API, or scheduled file exchanges where there isn’t one, so orders go out automatically and tracking numbers, inventory and returns come back without anyone re-typing them.",
  },
  {
    q: "Do you replace our existing tools or integrate with them?",
    /** also shown on the operations systems page */
    ops: true,
    a: "We integrate first. If a tool does its job, we connect it. We only build custom software where off-the-shelf tools force your team into manual work or workarounds.",
  },
  {
    q: "How do you handle reconciliation between payment processors and accounting?",
    /** also shown on the operations systems page */
    ops: true,
    a: "We match payouts from Shopify Payments, Stripe or PayPal to the orders, fees and refunds behind them, then post clean entries to QuickBooks or Xero. Anything that doesn’t match is flagged for review instead of discovered at month-end.",
  },
  {
    q: "Can I request just one service?",
    a: "Absolutely. You can book a single service or bundle multiple—whatever fits your goals and timeline.",
  },
  {
    q: "How do payments work?",
    a: "For projects, we usually split payments into 2 or 3 milestones. For monthly plans, billing is done upfront each month. Everything is clear and agreed upon before we start.",
  },
  {
    q: "What if I need changes after a project ends?",
    a: "We offer ongoing support, either through our monthly plan or as-needed add-ons. You won’t be left hanging.",
  },
];

export const contactForm = {
  goals: [
    "Brand Identity & Visuals",
    "Conversion & Lead Gen",
    "Product & UX",
    "Marketing & Growth",
    "Web/System Development",
    "Operations / System Integration",
    "Performance & Tech Optimization",
    "Full End-to-End Build",
    "Others",
  ],
  sizes: ["1-10", "10-50", "50-200", "200+"],
};
