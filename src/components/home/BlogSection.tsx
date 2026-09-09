import Link from "next/link";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/Icons";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/content/blog";

export function BlogSection() {
  const posts = blogPosts.slice(0, 3);
  return (
    <section className="pb-[100px] pt-[60px] md:pb-[139px] md:pt-[90px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr] md:gap-8">
          <SectionLabel>[08 Blog]</SectionLabel>
          <RevealWords as="h2" className="t-h2 text-ink md:text-right" segments={[{ text: "Stories, strategies, and creative", className: "text-blue" }, "\n", "perspectives from the team."]} />
        </div>

        <Link href="/blog" prefetch={false} className="t-h5 mt-[60px] inline-flex items-center gap-2 text-muted transition-colors hover:text-blue md:mt-[50px]">
          All Blogs <ArrowRightIcon className="size-5" />
        </Link>

        <div className="mt-4 grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} variant="scale" delay={i * 80}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
