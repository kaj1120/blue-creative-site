import type { Metadata } from "next";
import { Container } from "@/components/SectionLabel";
import { PageTitle } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BlogCard } from "@/components/BlogCard";
import { blogIntro, blogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Insights from Blue Creative on brand identity, Shopify and e-commerce, SaaS and app development, and growth for startups and brands in the US market.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="pb-[100px] md:pb-[160px]">
      <PageTitle title="Blog">
        {blogIntro.lead}
        <strong className="font-semibold text-ink">{blogIntro.bold1}</strong>
        {blogIntro.mid1}
        <strong className="font-semibold text-ink">{blogIntro.bold2}</strong>
        {blogIntro.mid2}
        <strong className="font-semibold text-ink">{blogIntro.bold3}</strong>
        {blogIntro.tail}
      </PageTitle>

      <Container className="mt-16 md:mt-[120px]">
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {blogPosts.map((p, i) => (
            <Reveal key={p.slug} variant="scale" delay={200 + (i % 3) * 100}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
