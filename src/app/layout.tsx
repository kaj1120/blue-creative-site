import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s - ${site.name}`,
  },
  description: site.seo.description,
  // canonical is set per page (pageMetadata); a canonical here would leak into every page that forgets one
  openGraph: { siteName: site.name, type: "website", locale: "en_US", images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon-mark.png", apple: "/favicon-mark.png" },
};

// Analytics only on the production deployment, so previews and local dev do not pollute the numbers.
// lazyOnload: gtag loads after the page is idle, so it never delays rendering or blocks the main thread on load.
const analyticsOn = process.env.VERCEL_ENV === "production" && Boolean(site.gaId);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {analyticsOn && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">
              {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${site.gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
