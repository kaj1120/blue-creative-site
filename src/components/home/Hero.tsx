import { Container } from "@/components/SectionLabel";
import { HeroTags } from "@/components/HeroTags";
import { CtaPill } from "@/components/Header";
import { Reveal, RevealWords } from "@/components/Reveal";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="pt-2 md:pt-[84px]">
      <Container>
        {/* mobile-only CTA under the header, like the original */}
        <div className="mb-4 flex justify-center lg:hidden">
          <CtaPill className="h-[46px] px-5" />
        </div>
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 md:grid-cols-[600px_1fr] md:grid-rows-[auto_auto] md:gap-x-[25px] md:gap-y-[53px]">
          <Reveal instant variant="fade" delay={100} className="md:col-start-1 md:row-start-1 md:w-[575px]">
            <HeroTags />
          </Reveal>
          <RevealWords instant as="h1" className="t-h1 text-[#141111] md:col-start-2 md:row-span-2 md:row-start-1" segments={["Messy Ops,", "\n", "Built Into", "\n", "Systems."]} mdBreaks />
          <Reveal instant delay={350} className="md:col-start-1 md:row-start-2">
            <p className="hidden items-center gap-2 text-[16px] font-medium uppercase leading-none tracking-[0.05em] text-[#141111] md:flex">
              <span className="scroll-track" aria-hidden>
                <span className="scroll-tick" />
              </span>
              scroll
            </p>
            <p className="t-p mt-1 max-w-[600px] text-muted">{site.description}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
