import type { Metadata } from "next";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { faqLd, pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Deliveries } from "@/components/home/Deliveries";
import { Services } from "@/components/home/Services";
import { Features } from "@/components/home/Features";
import { Workflow } from "@/components/home/Workflow";
import { About } from "@/components/home/About";
import { Testimonials } from "@/components/home/Testimonials";
import { Pricing } from "@/components/home/Pricing";
import { FAQSection } from "@/components/home/FAQSection";
import { BlogSection } from "@/components/home/BlogSection";

export const metadata: Metadata = pageMetadata({ absoluteTitle: site.seo.title, description: site.seo.description, path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqLd()} />
      <Hero />
      <Deliveries />
      <Services />
      <Features />
      <Workflow />
      <About />
      <Testimonials />
      <Pricing />
      <FAQSection />
      <BlogSection />
    </>
  );
}
