import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseBody, CaseHero, NextCase } from "@/components/case/CaseParts";
import { caseStudies, getCase, getNextCase } from "@/content/cases";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return pageMetadata({
    title: c.seoTitle ?? c.title,
    description: c.seoDescription ?? c.tagline,
    path: `/projects/${c.slug}`,
    image: { url: c.cover.src, width: c.cover.w, height: c.cover.h, alt: c.cover.alt },
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  return (
    <div className="page-slide pb-[100px] md:pb-[160px]">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Cases", path: "/projects" },
          { name: c.seoTitle ?? c.title, path: `/projects/${c.slug}` },
        ])}
      />
      <CaseHero c={c} />
      <CaseBody c={c} />
      <NextCase c={getNextCase(slug)} />
    </div>
  );
}
