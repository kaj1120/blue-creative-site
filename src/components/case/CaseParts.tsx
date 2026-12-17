import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { ArrowUpRightIcon, ArrowRightIcon } from "@/components/Icons";
import type { Block, CaseStudy, Media } from "@/content/cases";
import { CaseIndex, ScrollFrame } from "./CaseClient";

/* ---------- Hero ---------- */

export function CaseHero({ c }: { c: CaseStudy }) {
  const link = c.meta.find((m) => m.href);
  return (
    <Container className="pt-8 md:pt-[60px]">
      <Reveal instant variant="fade" delay={100}>
        <p className="t-h5 text-muted">
          <span className="text-blue">Case study</span> · {c.eyebrow}
        </p>
      </Reveal>
      <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
        <RevealWords instant as="h1" className="t-h2 max-w-[980px] text-ink" segments={[c.title]} delay={350} />
        {link && (
          <Reveal instant variant="fade" delay={300}>
            <a href={link.href} target="_blank" rel="noreferrer" className="t-h5 inline-flex shrink-0 items-center gap-1 text-muted transition-colors hover:text-blue">
              Project Link <ArrowUpRightIcon className="size-5" />
            </a>
          </Reveal>
        )}
      </div>
      <Reveal instant variant="slide" delay={150} className="mt-8 md:mt-10">
        <p className="t-h4 max-w-[860px] text-muted">{c.tagline}</p>
      </Reveal>

      {/* meta grid */}
      <Reveal instant variant="fade" delay={500} className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink/10 pt-8 md:mt-16 md:grid-cols-5 md:pt-10">
        {c.meta.map((m) => (
          <div key={m.label}>
            <p className="t-p text-muted">{m.label}</p>
            {m.href ? (
              <a href={m.href} target="_blank" rel="noreferrer" className="t-p mt-2 inline-flex items-center gap-1 text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-blue">
                {m.value} <ArrowUpRightIcon className="size-4" />
              </a>
            ) : (
              <p className="t-p mt-2 text-ink">{m.value}</p>
            )}
          </div>
        ))}
      </Reveal>

      {/* hero media */}
      <Reveal instant variant="up" delay={650} className="case-hero-media mt-10 md:mt-14" style={{ background: c.heroBg }}>
        <Image
          src={c.cover.src}
          alt={c.cover.alt}
          width={c.cover.w}
          height={c.cover.h}
          sizes="(max-width: 768px) 100vw, 1360px"
          priority
          className="case-hero-img"
        />
      </Reveal>
    </Container>
  );
}

/* ---------- Body: sticky index + blocks ---------- */

export function CaseBody({ c }: { c: CaseStudy }) {
  const sections = c.blocks.filter((b): b is Extract<Block, { type: "text" }> => b.type === "text").map((b) => ({ id: `s-${b.n}`, n: b.n, label: b.label }));
  return (
    <Container className="mt-16 md:mt-[120px]">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[220px_1fr] md:gap-[60px]">
        <div className="hidden md:block">
          <div className="sticky top-[150px]">
            <CaseIndex items={sections} />
          </div>
        </div>
        <div className="flex flex-col gap-16 md:gap-[110px]">
          {c.blocks.map((b, i) => (
            <CaseBlock key={i} b={b} />
          ))}
        </div>
      </div>
    </Container>
  );
}

function MediaImg({ m, sizes = "(max-width: 768px) 100vw, 1080px", className = "" }: { m: Media; sizes?: string; className?: string }) {
  return <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes={sizes} className={`h-auto w-full ${className}`} />;
}

function CaseBlock({ b }: { b: Block }) {
  switch (b.type) {
    case "text":
      return (
        <section id={`s-${b.n}`} className="scroll-mt-[140px]">
          <Reveal variant="fade">
            <p className="t-h5 text-muted">
              <span className="text-blue">({b.n})</span> {b.label}
            </p>
          </Reveal>
          <RevealWords as="h2" className="t-h3 mt-5 max-w-[860px] text-ink md:mt-7" segments={[b.heading]} />
          <Reveal variant="slide" delay={120} className="mt-7 flex max-w-[760px] flex-col gap-5 md:mt-9">
            {b.body.map((p, i) => (
              <p key={i} className="t-p text-muted">
                {p}
              </p>
            ))}
          </Reveal>
          {b.did && (
            <Reveal variant="fade" delay={220} className="mt-9 md:mt-11">
              <p className="t-p text-muted">(What we did)</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {b.did.map((d) => (
                  <li key={d} className="t-p inline-flex h-[40px] items-center rounded-pill bg-white px-4 text-ink">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </section>
      );

    case "image":
      return (
        <Reveal variant="up">
          <figure className="case-figure">
            {b.frame === "browser" ? (
              <div className="browser-frame">
                <div className="browser-bar">
                  <span className="browser-dots" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <MediaImg m={b.media} />
              </div>
            ) : b.frame === "none" ? (
              <div className="overflow-hidden rounded-[20px]">
                <MediaImg m={b.media} />
              </div>
            ) : (
              <div className="case-card" style={{ background: b.bg ?? "#fff" }}>
                <MediaImg m={b.media} className="rounded-[10px]" />
              </div>
            )}
            {b.media.caption && <figcaption className="case-caption">{b.media.caption}</figcaption>}
          </figure>
        </Reveal>
      );

    case "two-up":
      return (
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
          {b.items.map((m, i) => (
            <Reveal key={m.src} variant="up" delay={i * 120}>
              <figure className="case-figure">
                {/* fixed 16:10 window so the two cards always share the same height */}
                <div className="case-card" style={{ background: b.bg ?? "#fff" }}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[10px]">
                    <Image src={m.src} alt={m.alt} fill sizes="(max-width: 768px) 100vw, 540px" className="object-cover object-top" />
                  </div>
                </div>
                {m.caption && <figcaption className="case-caption">{m.caption}</figcaption>}
              </figure>
            </Reveal>
          ))}
        </div>
      );

    case "scroll":
      return (
        <Reveal variant="up">
          <ScrollFrame src={b.src} alt={b.alt} url={b.url} caption={b.caption} maxWidth={b.maxWidth} bg={b.bg} embed={b.embed} />
        </Reveal>
      );

    case "phone":
      return (
        <Reveal variant="up">
          <div className="case-phone-stage" style={{ background: b.bg }}>
            <div className="phone-frame">
              <MediaImg m={b.media} sizes="300px" />
            </div>
            {(b.heading || b.points) && (
              <div className="max-w-[420px] text-white">
                {b.heading && <h3 className="t-h4">{b.heading}</h3>}
                {b.points && (
                  <ul className="mt-6 flex flex-col gap-4">
                    {b.points.map((p) => (
                      <li key={p} className="t-p flex gap-3 text-white/75">
                        <span className="mt-[10px] size-[6px] shrink-0 rounded-full bg-white" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </Reveal>
      );

    case "phones":
      return (
        <Reveal variant="up">
          <div className="case-phones" style={{ background: b.bg }}>
            <div className="max-w-[720px]">
              <h3 className="t-h4 text-ink">{b.heading}</h3>
              {b.intro && <p className="t-p mt-3 text-muted">{b.intro}</p>}
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:mt-14 md:gap-x-6">
              {b.items.map((m, i) => (
                <li key={m.src} className="phone-item" style={{ ["--d" as string]: `${i * 90}ms` }}>
                  <div className="phone-shell">
                    <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 640px) 45vw, 320px" className="h-auto w-full" />
                  </div>
                  {m.caption && <p className="t-p mt-4 text-center text-muted">{m.caption}</p>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      );

    case "quote":
      return (
        <Reveal variant="up">
          <figure className="rounded-[20px] bg-blue px-7 py-9 text-white md:px-14 md:py-14">
            <blockquote className="t-h4 max-w-[900px]">“{b.text}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Image src={b.avatar} alt={b.name} width={56} height={56} className="size-14 rounded-full object-cover" />
              <div>
                <p className="t-h5">{b.name}</p>
                <p className="t-p text-white/70">{b.role}</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      );

    case "sites":
      return (
        <Reveal variant="fade">
          <p className="t-p text-muted">({b.heading})</p>
          <ul className="mt-4 grid grid-cols-1 gap-[10px] sm:grid-cols-2">
            {b.items.map((it) => (
              <li key={it.url}>
                <a
                  href={it.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-[14px] bg-white px-5 py-4 transition-shadow duration-300 hover:shadow-[0_16px_40px_-28px_rgba(0,0,0,0.35)]"
                >
                  <span>
                    <span className="t-h5 block text-ink">{it.name}</span>
                    <span className="t-p block text-muted">{it.note}</span>
                  </span>
                  <span className="t-p inline-flex shrink-0 items-center gap-1 text-muted transition-colors group-hover:text-blue">
                    {it.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRightIcon className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      );

    case "outcomes":
      return (
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {b.items.map((it, i) => (
            <Reveal key={it.title} variant="scale" delay={i * 100} className="rounded-[20px] bg-white p-7 md:p-8">
              <p className="t-num num text-[#797979]">0{i + 1}</p>
              <h3 className="t-h4 mt-8 text-ink md:mt-12">{it.title}</h3>
              <p className="t-p mt-4 text-muted">{it.body}</p>
            </Reveal>
          ))}
        </div>
      );
  }
}

/* ---------- Next case ---------- */

export function NextCase({ c }: { c: CaseStudy }) {
  return (
    <Container className="mt-20 md:mt-[140px]">
      <Reveal variant="up">
        <Link
          href={`/projects/${c.slug}`}
          prefetch={false}
          className="group grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[20px] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] md:grid-cols-[1fr_420px] md:p-10"
        >
          <div>
            <p className="t-h5 text-muted">Next case</p>
            <h2 className="t-h3 mt-4 text-ink">{c.title}</h2>
            <p className="t-p mt-4 max-w-[560px] text-muted">{c.tagline}</p>
            <p className="t-h5 mt-8 inline-flex items-center gap-2 text-blue">
              View case <ArrowRightIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </p>
          </div>
          <div className="overflow-hidden rounded-[14px]" style={{ background: c.heroBg }}>
            <Image src={c.cover.src} alt={c.cover.alt} width={c.cover.w} height={c.cover.h} sizes="(max-width: 768px) 100vw, 420px" className="h-auto w-full p-4 transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
        </Link>
      </Reveal>
    </Container>
  );
}
