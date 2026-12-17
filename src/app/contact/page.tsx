import type { Metadata } from "next";
import { Container } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { BuildingIcon, MailIcon, PhoneIcon } from "@/components/Icons";
import { ContactForm } from "@/components/ContactForm";
import Link from "next/link";
import { site } from "@/content/site";
import { contactNext } from "@/content/pages";
import { SectionLabel } from "@/components/SectionLabel";
import { ArrowRightIcon } from "@/components/Icons";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Blue Creative for a free brand audit or a project quote: Shopify stores, web and mobile apps, custom systems, branding, and technical SEO & GEO.",
  path: "/contact",
});

function Info({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line pb-6 last:border-0">
      <p className="t-h5 flex items-center gap-2 text-ink">
        <span className="text-ink">{icon}</span>
        {label}
      </p>
      <p className="t-p mt-4 text-muted">{children}</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="pb-[100px] md:pb-[160px]">
      <Container className="pt-10 md:pt-[60px]">
        <RevealWords instant as="h1" className="t-title text-blue" segments={["Contact Us"]} delay={150} />
        <RevealWords instant
          as="h2"
          className="mx-auto mt-14 text-center text-[28px] font-semibold leading-[1.2] tracking-[-0.04em] md:mt-[90px] md:text-[44px]"
          segments={[{ text: "Your brand deserves better.", className: "text-muted" }, "\n", { text: "Let’s build it right.", className: "text-ink" }]}
          delay={500}
        />

        <Reveal instant variant="scale" delay={700} className="mt-10 rounded-[20px] bg-white p-6 md:mt-12 md:p-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
            <div className="flex max-w-[240px] flex-col gap-6">
              <Info icon={<BuildingIcon className="size-5" />} label="Our Address">
                {site.address}
              </Info>
              <Info icon={<PhoneIcon className="size-5" />} label="Phone">
                {site.contactPhone}
              </Info>
              <Info icon={<MailIcon className="size-5" />} label="Email">
                {site.email}
              </Info>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </Container>

      <Container className="mt-[100px] md:mt-[140px]">
        <SectionLabel>{contactNext.label}</SectionLabel>
        <RevealWords as="h2" className="t-h2 mt-6 text-ink md:mt-10" segments={[contactNext.heading]} />
        <ol className="mt-12 grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {contactNext.steps.map((st, i) => (
            <Reveal as="li" key={st.n} variant="scale" delay={i * 80} className="rounded-[20px] bg-white p-7 md:p-8">
              <p className="t-num num text-muted">{st.n}</p>
              <h3 className="t-h4 mt-8 text-ink md:mt-12">{st.title}</h3>
              <p className="t-p mt-4 text-muted">{st.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal variant="fade" className="mt-12 md:mt-16">
          <h3 className="t-h4 text-ink">{contactNext.helpHeading}</h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {contactNext.help.map((h) => (
              <li key={h.href}>
                <Link href={h.href} prefetch={false} className="t-p inline-flex h-[48px] items-center gap-2 rounded-pill bg-white px-5 text-ink transition-colors hover:text-blue">
                  {h.label} <ArrowRightIcon className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </div>
  );
}
