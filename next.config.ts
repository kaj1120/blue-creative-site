import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // lets a production build coexist with a running dev server (NEXT_DIST_DIR=.next-prod next build)
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Old (Framer-era) case URLs, kept so existing search results and links still land on the page
  async redirects() {
    return [
      { source: "/projects/x-asvii", destination: "/projects/aurcore-shopify-ecommerce", permanent: true },
      { source: "/projects/viuso-lui", destination: "/projects/paira-ai-mobile-app", permanent: true },
      { source: "/projects/glasso", destination: "/projects/custom-order-management-system", permanent: true },
    ];
  },
};

export default nextConfig;
