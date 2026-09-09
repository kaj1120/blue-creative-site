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

export default function HomePage() {
  return (
    <>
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
