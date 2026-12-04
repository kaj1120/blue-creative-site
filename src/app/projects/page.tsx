import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/SectionLabel";
import { PageTitle } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies",
  description:
    "Selected work by Blue Creative: Shopify and subscription commerce, a custom order management system, an AI mobile app, corporate websites and brand identity.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="pb-[100px] md:pb-[160px]">
      <PageTitle title="Cases">
        This is the kind of work we live for—<span className="text-ink">branding</span>, <span className="text-ink">websites</span>, and{" "}
        <span className="text-ink">digital experiences</span> that don’t just look great, but deliver real results. Scroll through a few of our favorite
        collaborations.
      </PageTitle>

      <Container className="mt-16 md:mt-[120px]">
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} variant="scale" delay={200 + (i % 2) * 120}>
              <Link href={`/projects/${p.slug}`} prefetch={false} className="group block rounded-[20px] bg-white p-2 transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-white">
                  <Image src={p.cover} alt={p.title} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="flex items-center justify-between gap-4 px-6 pb-7 pt-8">
                  <h2 className="truncate text-[20px] font-semibold tracking-[-0.04em] text-ink md:text-[22px]">{p.cardTitle}</h2>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="t-p inline-flex h-[40px] items-center rounded-pill bg-[#f4f4f4] px-4 text-ink">{p.tags[0]}</span>
                    {p.tags.length > 1 && (
                      <span className="t-p inline-flex h-[40px] items-center rounded-pill bg-[#f4f4f4] px-4 text-ink" title={p.tags.slice(1).join(", ")}>
                        +{p.tags.length - 1}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
