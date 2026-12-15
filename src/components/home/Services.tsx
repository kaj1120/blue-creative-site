import Link from "next/link";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { ArrowRightIcon, BoxIcon, ChartIcon, MobileIcon, StrategyIcon, SystemIcon } from "@/components/Icons";
import { services } from "@/content/site";

const icons = { system: SystemIcon, strategy: StrategyIcon, mobile: MobileIcon, chart: ChartIcon, box: BoxIcon };

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 pt-[120px] md:pt-[150px]">
      <Container>
        <SectionLabel>[01 Services]</SectionLabel>
        <RevealWords
          as="h2"
          className="t-h2 mt-6 max-w-[920px] text-ink md:mt-10"
          segments={["Not just suggestions - we deliver", "\n", { text: "growth, clarity, and real impact.", className: "text-blue" }]}
        />

        <div className="mt-[95px] flex flex-col gap-[14px] md:mt-[82px]">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal
                key={s.title}
                variant="scale"
                delay={i * 50}
                className="group grid grid-cols-1 gap-4 rounded-[20px] bg-white px-6 py-8 transition-shadow duration-300 hover:shadow-[0_10px_40px_-20px_rgba(17,26,189,0.25)] md:min-h-[140px] md:grid-cols-[440px_1fr_auto] md:items-center md:gap-10 md:px-10 md:py-9"
              >
                <h3 className="t-h3 order-1 text-ink md:order-3 md:text-right">{s.title}</h3>
                <Icon className="order-2 size-11 text-blue" />
                <p className="t-p order-3 max-w-[440px] text-muted md:order-1">{s.body}</p>
                {"href" in s && (
                  <Link href={s.href} prefetch={false} className="t-p order-5 inline-flex items-center gap-2 text-blue hover:underline md:col-span-3">
                    Learn how we build operations systems <ArrowRightIcon className="size-4" />
                  </Link>
                )}
                {"points" in s && (
                  <ul className="order-4 mt-4 grid grid-cols-1 gap-[14px] sm:grid-cols-2 md:col-span-3 md:mt-2 md:grid-cols-4">
                    {s.points.map((pt) => (
                      <li key={pt.label} className="rounded-[14px] bg-bg px-5 py-5">
                        <p className="t-h5 text-ink">{pt.label}</p>
                        <p className="t-p mt-2 text-muted">{pt.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            );
          })}

          <Reveal variant="scale" delay={200}>
            <Link
              href="/contact"
              prefetch={false}
              className="group flex flex-col justify-between gap-8 rounded-[20px] bg-blue px-6 py-9 text-white transition-colors duration-300 hover:bg-blue-deep md:min-h-[140px] md:flex-row md:items-center md:px-10 md:py-10"
            >
              <span className="t-h3">Ready to Start?</span>
              <span className="t-h3 inline-flex items-center gap-4">
                <span className="size-[10px] rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
                Get in Touch
              </span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
