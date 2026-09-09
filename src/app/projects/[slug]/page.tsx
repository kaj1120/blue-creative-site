import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseBody, CaseHero, NextCase } from "@/components/case/CaseParts";
import { caseStudies, getCase, getNextCase } from "@/content/cases";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return { title: `${c.title} · Case study`, description: c.tagline, openGraph: { images: [c.cover.src] } };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  return (
    <div className="page-slide pb-[100px] md:pb-[160px]">
      <CaseHero c={c} />
      <CaseBody c={c} />
      <NextCase c={getNextCase(slug)} />
    </div>
  );
}
