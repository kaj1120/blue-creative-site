import Image from "next/image";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { RevealWords } from "@/components/Reveal";
import { StarIcon } from "@/components/Icons";
import { testimonials } from "@/content/site";

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <article className="flex min-h-[450px] w-[86vw] shrink-0 flex-col gap-[40px] rounded-[20px] bg-white p-8 md:w-[680px] md:gap-[35px] md:p-10">
      <header className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Image src={t.avatar} alt={t.name} width={80} height={80} className="size-[68px] rounded-[10px] object-cover md:size-[80px]" />
          <div>
            <p className="t-h5 text-ink">{t.name}</p>
            <p className="t-p text-muted">{t.role}</p>
          </div>
        </div>
        <div className="flex gap-1 text-ink" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} className="size-4" />
          ))}
        </div>
      </header>
      <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.04em] text-ink md:text-[28px] md:leading-[1.3]">{t.quote}</p>
    </article>
  );
}

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];
  return (
    <section className="pt-[120px] md:pt-[120px]">
      <Container>
        <SectionLabel>[05 Testimonials]</SectionLabel>
        <RevealWords as="h2" className="t-h2 mt-6 text-ink md:mt-10" segments={["Real stories. Real winners.", "\n", { text: "Straight from our clients.", className: "text-blue" }]} />
      </Container>
      <div className="marquee mt-[60px] overflow-hidden md:mt-[80px]" style={{ ["--marquee-duration" as string]: "55s" }}>
        <div className="marquee-track flex w-max gap-[12px] pr-[12px]">
          {loop.map((t, i) => (
            <Card key={`${t.name}-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
