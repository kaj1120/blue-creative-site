import type { Metadata } from "next";
import { Container } from "@/components/SectionLabel";
import { PageTitle } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BlogCard } from "@/components/BlogCard";
import Link from "next/link";
import { blogIntro, blogPosts } from "@/content/blog";
import { blogTopics } from "@/content/pages";
import { SectionLabel } from "@/components/SectionLabel";
import { RevealWords } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/Icons";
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

      <Container className="mt-[100px] md:mt-[160px]">
        <SectionLabel>{blogTopics.label}</SectionLabel>
        <RevealWords as="h2" className="t-h2 mt-6 text-ink md:mt-10" segments={[blogTopics.heading]} />
        <div className="mt-12 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {blogTopics.items.map((t, i) => (
            <Reveal key={t.title} variant="scale" delay={i * 80} className="flex flex-col rounded-[20px] bg-white p-7">
              <h3 className="t-h4 text-ink">{t.title}</h3>
              <p className="t-p mt-4 text-muted">{t.body}</p>
              <Link href={t.href} prefetch={false} className="t-p mt-auto inline-flex items-center gap-2 pt-8 text-blue hover:underline">
                {t.link} <ArrowRightIcon className="size-4" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
