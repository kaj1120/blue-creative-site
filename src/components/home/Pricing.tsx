import Link from "next/link";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { CheckIcon, StarOutlineIcon } from "@/components/Icons";
import { pricing } from "@/content/site";

function Pill({ children }: { children: string }) {
  return <span className="t-p inline-flex h-[38px] items-center rounded-pill bg-[#f4f4f4] px-4 text-ink">{children}</span>;
}

function CTA({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} prefetch={false} className="t-p group inline-flex h-[54px] items-center justify-center gap-3 rounded-pill bg-blue px-7 text-white transition-colors hover:bg-blue-deep">
      <span className="size-[7px] rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
      {children}
    </Link>
  );
}

export function Pricing() {
  const { subscription: s, project: p } = pricing;
  return (
    <section id="pricing" className="scroll-mt-24 pt-[120px] md:pt-[208px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr] md:gap-8">
          <SectionLabel>[06 Pricing]</SectionLabel>
          <RevealWords as="h2" className="t-h2 text-ink md:text-right" segments={["Flexible plans. Serious impact.", "\n", { text: "We are here for you.", className: "text-blue" }]} />
        </div>

        <p className="t-small mt-[60px] text-muted md:mt-[50px]">
          {pricing.note}{" "}
          <Link href="/contact" prefetch={false} className="underline underline-offset-2 hover:text-blue">
            contact us
          </Link>
          .
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-[1fr_2fr]">
          <Reveal variant="scale" className="flex flex-col rounded-[20px] bg-white p-6 md:p-7">
            <h4 className="t-h4 text-ink">{s.title}</h4>
            <p className="t-p mt-3 max-w-[400px] text-muted">{s.body}</p>
            <p className="mt-9 flex items-baseline gap-3">
              <span className="num text-[40px] font-semibold leading-none tracking-[-0.04em] text-ink md:text-[44px]">
                <Counter from={s.priceFrom} to={s.price} prefix="$" format />
              </span>
              <span className="t-p text-muted">{s.per}</span>
            </p>
            <div className="mt-9">
              <Pill>What&apos;s Included</Pill>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {s.included.map((i) => (
                <li key={i} className="t-p flex items-center gap-3 text-ink">
                  <CheckIcon className="size-4 shrink-0" />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col md:mt-auto md:pt-10">
              <CTA href="/contact">{s.cta}</CTA>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={100} className="flex flex-col rounded-[20px] bg-white p-6 md:p-7">
            <div className="flex flex-col-reverse items-start gap-5 md:flex-row md:justify-between md:gap-6">
              <div>
                <h4 className="t-h4 text-ink">{p.title}</h4>
                <p className="t-p mt-3 max-w-[400px] text-muted">{p.body}</p>
              </div>
              <span className="t-p inline-flex h-[40px] shrink-0 items-center gap-2 rounded-pill border border-ink px-4 text-ink">
                <StarOutlineIcon className="size-4" />
                {p.badge}
              </span>
            </div>
            <p className="mt-9 flex items-baseline gap-3">
              <span className="text-[40px] font-semibold leading-none tracking-[-0.04em] text-ink md:text-[44px]">{p.from}</span>
              <span className="num text-[40px] font-semibold leading-none tracking-[-0.04em] text-ink md:text-[44px]">
                <Counter from={p.priceFrom} to={p.price} prefix="$" format />
              </span>
            </p>
            <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <Pill>What&apos;s Included</Pill>
                <ul className="mt-6 flex flex-col gap-3">
                  {p.included.map((i) => (
                    <li key={i} className="t-p flex items-center gap-3 text-ink">
                      <CheckIcon className="size-4 shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Pill>Popular Services</Pill>
                <ul className="mt-6 flex flex-col gap-3">
                  {p.popular.map((i) => (
                    <li key={i.name} className="t-p flex items-center justify-between gap-3 text-ink">
                      <span className="flex items-center gap-3">
                        <span className="size-1 rounded-full bg-ink" />
                        {i.name}
                      </span>
                      <span className="text-muted">{i.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-start gap-4 md:mt-auto md:flex-row md:items-center md:gap-6 md:pt-10">
              <CTA href="/contact">{p.cta}</CTA>
              <p className="t-p text-muted">{p.ctaNote}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
