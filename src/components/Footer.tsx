import Image from "next/image";
import Link from "next/link";
import { footerLegal, footerNav, site } from "@/content/site";
import { RevealWords } from "./Reveal";

function FLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} prefetch={false} className="t-p group inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white">
      <span className="text-white/40">[</span>
      <span>{children}</span>
      <span className="text-white/40">]</span>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="p-2">
      <div className="relative overflow-hidden rounded-[20px] bg-blue px-3 pb-8 pt-8 text-white md:px-8 md:pb-10 md:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
          <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Footer">
            {footerNav.map((n) => (
              <FLink key={n.label} href={n.href}>
                {n.label}
              </FLink>
            ))}
          </nav>
          <nav className="flex gap-x-8" aria-label="Legal">
            {footerLegal.map((n) => (
              <FLink key={n.label} href={n.href}>
                {n.label}
              </FLink>
            ))}
          </nav>
        </div>

        <div className="mt-14 text-center md:mt-[44px]">
          <RevealWords
            as="h2"
            className="mx-auto max-w-[900px] text-[28px] font-semibold leading-[1.2] tracking-[-0.04em] md:text-[60px] md:leading-[72px]"
            segments={[{ text: "Your brand deserves better.", className: "text-white/60" }, "\n", "Let’s build it right."]}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 items-end gap-10 md:mt-[77px] md:grid-cols-3">
          <div className="order-3 md:order-1">
            <p className="t-logo">Blue Creative</p>
            <p className="t-small mt-2 text-white/70">{site.year}©All rights reserved.</p>
          </div>
          <div className="order-2 flex justify-start md:justify-center">
            <Image src="/images/shopify-partner.png" alt="Shopify Certified Partner" width={96} height={96} className="size-[96px]" />
          </div>
          <div className="order-1 flex flex-col gap-6 md:order-3 md:items-end md:text-right">
            <div>
              <p className="t-p text-white/60">Email</p>
              <a href={`mailto:${site.email}`} className="t-h4 mt-1 block hover:underline">
                {site.email}
              </a>
            </div>
            <div>
              <p className="t-p text-white/60">Phone</p>
              <a href={site.phoneHref} className="t-h4 mt-1 block hover:underline">
                {site.phone}
              </a>
            </div>
            <div className="t-p flex gap-7 text-white/70">
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn
              </a>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
