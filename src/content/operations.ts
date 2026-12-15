import { faq } from "./site";

type Segment = string | { text: string; className?: string };

/** Landing page /services/operations-systems. Process steps come from `workflow` in site.ts. */

export const opsPath = "/services/operations-systems";

export const opsSeo = {
  title: "Operations Systems & Integrations",
  description:
    "Custom OMS, Shopify–3PL fulfillment sync, subscription systems and Shopify/Stripe to QuickBooks or Xero reconciliation. We turn manual operations into systems.",
};

export const opsHero = {
  label: "[Operations Systems & Integrations]",
  title: ["Operations", "Systems"],
  lead: "Orders copied between tools, stock numbers that disagree, subscription changes in the inbox, a month-end that takes a week. We map how your business actually runs and turn it into one connected system, so your team handles the exceptions, not the data entry.",
  cta: "Get in Touch",
};

export const opsProblems = {
  label: "[01 Sound familiar?]",
  heading: <Segment[]>["Your operations run on ", { text: "people, spreadsheets and inboxes.", className: "text-blue" }],
  items: [
    { title: "People are the integration", body: "Orders are exported, copied and re-typed between the store, the warehouse and the books." },
    { title: "The numbers disagree", body: "The store, the warehouse and the spreadsheet each show a different stock level." },
    { title: "Changes live in the inbox", body: "Address changes, skips, swaps and refunds arrive by email and get applied by hand." },
    { title: "Month-end takes days", body: "Payouts, fees and refunds are matched line by line before anyone trusts the numbers." },
  ],
};

export const opsModules = {
  label: "[02 What we build]",
  heading: <Segment[]>["Four systems, ", { text: "one connected operation.", className: "text-blue" }],
  items: [
    {
      tag: "Orders",
      title: "Order management",
      body: "One place for every order, whatever channel it came from, with the rules your team follows built in.",
      points: ["Custom OMS", "Multi-channel order aggregation", "Order states, roles & approvals", "Exception queues", "Operational reporting"],
      read: { title: "7 signs you need an order management system", href: "/blog/signs-you-need-an-order-management-system" },
    },
    {
      tag: "Fulfillment",
      title: "Fulfillment & logistics",
      body: "Orders flow to the warehouse and tracking flows back, without a person in the middle.",
      points: ["Shopify ↔ 3PL / warehouse integration", "Order routing & split shipments", "Tracking & inventory sync", "Returns flow"],
      read: { title: "Connecting Shopify to your 3PL", href: "/blog/connect-shopify-to-3pl-order-fulfillment-sync" },
    },
    {
      tag: "Subscriptions",
      title: "Subscription systems",
      body: "Plans customers manage themselves, wired straight into orders and fulfillment.",
      points: ["Subscription logic & rules", "Self-service customer portal", "Skips, swaps & pauses", "Renewals & failed payments"],
      read: { title: "Why subscription plugins break at scale", href: "/blog/subscription-commerce-off-the-shelf-plugins-break-at-scale" },
    },
    {
      tag: "Finance",
      title: "Finance & reconciliation",
      body: "Payouts reconciled to the orders, fees and refunds behind them, and posted cleanly to the books.",
      points: ["Shopify Payments, Stripe & PayPal payouts", "QuickBooks / Xero sync", "Fee & refund mapping", "Exception reports"],
      read: { title: "Automating Shopify to QuickBooks reconciliation", href: "/blog/automate-shopify-quickbooks-reconciliation" },
    },
  ],
};

export const opsProcess = {
  label: "[03 How we work]",
  heading: <Segment[]>["From the way you work today ", { text: "→ a system that runs it.", className: "text-blue" }],
};

export const opsStack = {
  label: "[04 Works with your stack]",
  heading: <Segment[]>["We connect the tools ", { text: "you already run.", className: "text-blue" }],
  tools: ["Shopify", "Shopify Payments", "Stripe", "PayPal", "QuickBooks Online", "Xero", "3PL & warehouse APIs", "WooCommerce migrations", "Google Sheets", "Custom REST APIs"],
  note: "Don’t see yours? If it has an API or a scheduled export, we can usually connect it.",
};

export const opsCases = {
  label: "[05 In practice]",
  heading: <Segment[]>["Systems we’ve built ", { text: "for real operations.", className: "text-blue" }],
  slugs: ["advanced-shopify-infrastructure-for-subscription-growth", "custom-order-management-system"],
};

export const opsFaq = [
  ...faq.filter((f) => "ops" in f),
  {
    q: "How long does an operations project take?",
    a: "It depends on scope. A single integration, such as Shopify to a 3PL or payouts to QuickBooks, can often go live in a few weeks. A custom OMS or subscription system is built in stages, starting with the part that costs your team the most time.",
  },
  {
    q: "What does it cost?",
    a: "Operations work is quoted on scope, because it depends on your tools, order volume and rules. We start by mapping the process with you, then give you a fixed proposal for the first stage.",
  },
];

export const opsCta = {
  heading: "Tell us how your operations run today.",
  body: "A short call is enough to find the biggest bottleneck and sketch what a system for it would look like.",
  button: "Get in Touch",
};
