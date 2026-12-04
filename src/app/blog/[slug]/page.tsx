import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { blogPosts, getPost, isoDate } from "@/content/blog";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingLd, breadcrumbLd, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.title,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    image: { url: p.cover, width: p.coverW, height: p.coverH, alt: p.title },
    publishedTime: isoDate(p.date),
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const published = isoDate(p.date);

  return (
    <article className="page-slide pb-[100px] md:pb-[160px]">
      <JsonLd
        data={[
          blogPostingLd({ title: p.title, excerpt: p.excerpt, path, image: p.cover, datePublished: published, keywords: p.tags }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: p.title, path },
          ]),
        ]}
      />
      <Container className="pt-8 md:pt-[60px]">
        <div className="mx-auto max-w-[700px]">
          <Reveal variant="fade" delay={100}>
            <time dateTime={published} className="t-small block text-muted">
              {p.date}
            </time>
          </Reveal>
          <RevealWords as="h1" className="t-h2 mt-4 text-ink" segments={[p.title]} delay={200} />
          <Reveal variant="fade" delay={500}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="t-p inline-flex h-[40px] items-center rounded-pill bg-[#e8e8e8] px-4 text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={600} className="mt-10">
            <Image src={p.cover} alt={p.title} width={p.coverW} height={p.coverH} sizes="(max-width: 768px) 100vw, 700px" className="aspect-[700/455] w-full rounded-[20px] object-cover" priority />
          </Reveal>
          <Reveal delay={750} variant="fade" className="prose-bc mt-6">
            <div dangerouslySetInnerHTML={{ __html: p.body }} />
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
