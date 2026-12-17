import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon } from "@/components/Icons";
import { workflow } from "@/content/site";
import { getCase } from "@/content/cases";
import { opsCases, opsCta, opsFaq, opsHero, opsModules, opsPath, opsProblems, opsProcess, opsSeo, opsStack } from "@/content/operations";
import { breadcrumbLd, faqLd, pageMetadata, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: opsSeo.title, description: opsSeo.description, path: opsPath });

function Section({ label, heading, children, className, instant }: { label: string; heading: React.ComponentProps<typeof RevealWords>["segments"]; children: React.ReactNode; className?: string; instant?: boolean }) {
  return (
    <section className={className ?? "pt-[120px] md:pt-[160px]"}>
      <Container>
        <SectionLabel>{label}</SectionLabel>
        <RevealWords instant={instant} as="h2" className="t-h2 mt-6 max-w-[980px] text-ink md:mt-10" segments={heading} />
        <div className="mt-12 md:mt-[72px]">{children}</div>
      </Container>
    </section>
  );
}

export default function OperationsSystemsPage() {
  const cases = opsCases.slugs.map((s) => getCase(s)).filter((c) => c !== undefined);

  return (
    <div className="pb-[100px] md:pb-[160px]">
      <JsonLd
        data={[
          serviceLd({ name: opsSeo.title, description: opsSeo.description, path: opsPath, offers: opsModules.items.map((m) => m.title) }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/#services" },
            { name: opsSeo.title, path: opsPath },
          ]),
          faqLd(opsFaq),
        ]}
      />

      {/* Hero */}
      <Container className="pt-8 md:pt-[60px]">
        <Reveal instant variant="fade" delay={100}>
          <SectionLabel>{opsHero.label}</SectionLabel>
        </Reveal>
        <RevealWords instant as="h1" className="t-title t-title-long mt-6 text-blue md:mt-10" segments={[opsHero.title[0], "\n", opsHero.title[1]]} delay={150} />
        <div className="mt-10 grid grid-cols-1 items-end gap-8 md:mt-16 md:grid-cols-[minmax(0,640px)_1fr]">
          <Reveal instant delay={350}>
            <p className="t-p text-muted">{opsHero.lead}</p>
          </Reveal>
          <Reveal instant delay={450} className="md:justify-self-end">
            <Link href="/contact" prefetch={false} className="t-p inline-flex h-[54px] items-center gap-3 rounded-pill bg-blue px-7 text-white transition-colors hover:bg-blue-deep">
              <span className="size-[7px] rounded-full bg-white" />
              {opsHero.cta}
            </Link>
          </Reveal>
        </div>
      </Container>

      {/* Problems */}
      <Section instant label={opsProblems.label} heading={opsProblems.heading}>
        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {opsProblems.items.map((it, i) => (
            <Reveal key={it.title} variant="scale" delay={i * 80} className="rounded-[20px] bg-white p-7 md:p-8">
              <p className="t-num num text-muted">0{i + 1}</p>
              <h3 className="t-h4 mt-8 text-ink md:mt-12">{it.title}</h3>
              <p className="t-p mt-4 text-muted">{it.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Modules */}
      <Section label={opsModules.label} heading={opsModules.heading}>
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
          {opsModules.items.map((m, i) => (
            <Reveal key={m.tag} variant="scale" delay={(i % 2) * 100} className="flex flex-col rounded-[20px] bg-white p-7 md:p-10">
              <span className="t-p inline-flex h-[40px] w-fit items-center rounded-pill bg-blue px-4 text-white">{m.tag}</span>
              <h3 className="t-h3 mt-8 text-ink">{m.title}</h3>
              <p className="t-p mt-4 max-w-[520px] text-muted">{m.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {m.points.map((pt) => (
                  <li key={pt} className="t-p inline-flex min-h-[40px] items-center rounded-pill bg-bg px-4 py-2 text-ink">
                    {pt}
                  </li>
                ))}
              </ul>
              <Link href={m.read.href} prefetch={false} className="t-p mt-auto inline-flex items-center gap-2 pt-10 text-blue hover:underline">
                Read: {m.read.title} <ArrowRightIcon className="size-4" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section label={opsProcess.label} heading={opsProcess.heading}>
        <ol className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((w, i) => (
            <Reveal as="li" key={w.n} variant="scale" delay={i * 80} className="rounded-[20px] bg-white p-7 md:p-8">
              <p className="t-num num text-muted">{w.n}</p>
              <h3 className="t-h4 mt-8 text-ink md:mt-12">{w.title}</h3>
              <p className="t-p mt-4 text-muted">{w.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Stack */}
      <Section label={opsStack.label} heading={opsStack.heading}>
        <Reveal variant="fade">
          <ul className="flex flex-wrap gap-2">
            {opsStack.tools.map((t) => (
              <li key={t} className="t-h5 inline-flex h-[54px] items-center rounded-pill bg-white px-6 text-ink">
                {t}
              </li>
            ))}
          </ul>
          <p className="t-p mt-8 text-muted">{opsStack.note}</p>
        </Reveal>
      </Section>

      {/* Cases */}
      <Section label={opsCases.label} heading={opsCases.heading}>
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
          {cases.map((c, i) => (
            <Reveal key={c.slug} variant="scale" delay={i * 120}>
              <Link href={`/projects/${c.slug}`} prefetch={false} className="group block rounded-[20px] bg-white p-2 transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-bg">
                  <Image src={c.cover.src} alt={c.cover.alt} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="px-6 pb-7 pt-8">
                  <p className="t-small text-muted">{c.eyebrow}</p>
                  <h3 className="t-h4 mt-2 text-ink">{c.title}</h3>
                  <p className="t-p mt-3 text-muted">{c.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <section className="pt-[120px] md:pt-[160px]">
        <Container>
          <SectionLabel>[06 FAQ]</SectionLabel>
          <div className="mt-6 grid grid-cols-1 gap-[60px] md:mt-10 md:grid-cols-[minmax(0,540px)_1fr] md:gap-[80px]">
            <RevealWords as="h2" className="t-h2 text-ink" segments={[{ text: "Operations questions", className: "text-blue" }, "\n", "we hear most."]} />
            <FAQ items={opsFaq} />
          </div>
        </Container>
      </section>

      {/* CTA */}
      <Container className="mt-[120px] md:mt-[160px]">
        <Reveal variant="scale">
          <Link
            href="/contact"
            prefetch={false}
            className="group flex flex-col gap-8 rounded-[20px] bg-blue px-6 py-10 text-white transition-colors duration-300 hover:bg-blue-deep md:flex-row md:items-end md:justify-between md:px-10 md:py-14"
          >
            <span className="max-w-[760px]">
              <span className="t-h3 block">{opsCta.heading}</span>
              <span className="t-p mt-4 block text-white/70">{opsCta.body}</span>
            </span>
            <span className="t-h3 inline-flex shrink-0 items-center gap-4">
              <span className="size-[10px] rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
              {opsCta.button}
            </span>
          </Link>
        </Reveal>
      </Container>
    </div>
  );
}
