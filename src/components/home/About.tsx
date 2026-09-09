import Image from "next/image";
import { Container } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { PlusIcon } from "@/components/Icons";
import { stats, team } from "@/content/site";

export function About() {
  return (
    <section className="px-2 pt-[120px] md:pt-[200px]">
      <div className="rounded-[20px] bg-blue-deep px-3 py-[80px] text-white md:px-0 md:py-[100px]">
        <Container>
          <p className="t-label text-white">[04 About]</p>
          <RevealWords
            as="h2"
            className="t-h2 mt-6 md:mt-10"
            segments={[{ text: "Creative minds. Real humans.", className: "text-white/50" }, "\n", "One tight-knit team."]}
          />

          <div className="mt-[144px] grid grid-cols-1 gap-[120px] md:gap-12 md:grid-cols-2 md:items-end">
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="num text-[44px] font-semibold leading-none tracking-[-0.04em] md:text-[60px] md:leading-[72px]">
                    <Counter from={s.from} to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="t-p mt-2 text-white/60">{s.label}</p>
                </div>
              ))}
            </div>
            <Reveal variant="fade" className="t-p text-white/60 md:max-w-[450px] md:justify-self-end md:self-start">
              We’re not just here to make things look good - <span className="text-white">we’re here to make them work.</span> From bold startups to
              growing brands, we help teams bring their ideas to life through <span className="text-white">strategy</span>,{" "}
              <span className="text-white">design</span>, <span className="text-white">and digital experiences that matter</span>.
            </Reveal>
          </div>

          <h4 className="t-h4 mt-[72px] md:mt-[72px]">Our Team</h4>
          <div className="mt-8 grid grid-cols-1 gap-2 md:mt-[80px] md:grid-cols-[1fr_398px]">
            {/* cards expand from the left, like the original */}
            <Reveal variant="clip" className="grid grid-cols-1 gap-8 rounded-[14px] border border-[#2730c3] bg-blue p-3 md:grid-cols-[270px_1fr] md:gap-10">
              <Image src={team.photo} alt={team.name} width={800} height={800} className="aspect-[270/340] w-full rounded-[10px] object-cover md:w-[270px]" />
              <div className="flex flex-col justify-between px-3 pb-6 md:px-0 md:pt-8">
                <div>
                  <p className="t-h4">{team.name}</p>
                  <p className="t-h5 mt-1 text-white/50">{team.role}</p>
                </div>
                <p className="t-h4 mt-10 max-w-[520px] text-white/50 md:mt-16">
                  We’re not a big agency - and that’s the point. <span className="text-white">We care more about meaningful work, strong partnerships, and results</span> than
                  we do about noise.
                </p>
              </div>
            </Reveal>
            <Reveal variant="clip" delay={200} className="flex flex-col justify-between rounded-[14px] border border-[#2730c3] bg-blue p-8 md:p-10">
              <PlusIcon className="size-12" />
              <ul className="mt-10 flex flex-col gap-3 text-right md:mt-0">
                {team.roster.map((r) => (
                  <li key={r} className="t-h4">
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
