import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { ArrowRightIcon } from "@/components/Icons";
import { blogPosts, getPost, isoDate, relatedPosts, relatedWork } from "@/content/blog";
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
    title: p.seoTitle ?? p.title,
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
          <Reveal instant variant="fade" delay={100}>
            <time dateTime={published} className="t-small block text-muted">
              {p.date}
            </time>
          </Reveal>
          <RevealWords instant as="h1" className="t-h2 mt-4 text-ink" segments={[p.title]} delay={200} />
          <Reveal instant variant="fade" delay={500}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="t-p inline-flex h-[40px] items-center rounded-pill bg-[#e8e8e8] px-4 text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal instant delay={300} className="mt-10">
            <Image src={p.cover} alt={p.title} width={p.coverW} height={p.coverH} sizes="(max-width: 768px) 100vw, 700px" className="aspect-[700/455] w-full rounded-[20px] object-cover" priority />
          </Reveal>
          <Reveal instant delay={450} variant="fade" className="prose-bc mt-6">
            <div dangerouslySetInnerHTML={{ __html: p.body }} />
          </Reveal>
        </div>
      </Container>

      <Container className="mt-20 md:mt-[120px]">
        <h2 className="t-h3 text-ink">Related work</h2>
        <ul className="mt-8 grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {relatedWork(p.slug).map((w) => (
            <li key={w.href}>
              <Link href={w.href} prefetch={false} className="group flex h-full flex-col justify-between gap-8 rounded-[20px] bg-white p-7 transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]">
                <span>
                  <span className="t-small text-muted">{w.label}</span>
                  <span className="t-h5 mt-2 block text-ink">{w.title}</span>
                </span>
                <ArrowRightIcon className="size-5 text-blue transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="t-h3 mt-16 text-ink md:mt-20">Keep reading</h2>
        <div className="mt-8 grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {relatedPosts(p.slug).map((r) => (
            <BlogCard key={r.slug} post={r} />
          ))}
        </div>
      </Container>
    </article>
  );
}
