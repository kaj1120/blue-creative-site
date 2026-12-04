import Image from "next/image";
import { Carousel } from "@/components/Carousel";
import { recentDeliveries } from "@/content/projects";
import { clients } from "@/content/site";
import { Reveal } from "@/components/Reveal";

function LogoRow() {
  return (
    <ul className="flex shrink-0 items-center gap-[64px] pr-[64px] md:gap-[110px] md:pr-[110px]" aria-hidden>
      {clients.map((c) => (
        <li key={c.name} className="flex shrink-0 items-center">
          <Image src={c.src} alt={c.name} width={c.w} height={c.h} className="h-[20px] w-auto object-contain opacity-90 [filter:grayscale(1)] md:h-[26px]" />
        </li>
      ))}
    </ul>
  );
}

export function Deliveries() {
  return (
    <section className="mt-12 md:mt-[73px]">
      <Reveal variant="fade" delay={200}>
        <Carousel items={recentDeliveries} />
      </Reveal>

      <Reveal variant="fade" className="mt-14 md:mt-[77px]">
        <p className="mx-auto max-w-[1120px] px-5 text-center text-[16px] font-normal leading-[22px] tracking-[-0.02em] text-muted md:font-semibold">Trusted by top companies</p>
        {/* continuous logo ticker, like the original */}
        <div className="marquee marquee-fade mt-8 overflow-hidden md:mt-[50px]" style={{ ["--marquee-duration" as string]: "38s" }} aria-label="Clients">
          <div className="marquee-track flex w-max">
            <LogoRow />
            <LogoRow />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
