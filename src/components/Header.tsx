"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";
import { CloseIcon, MenuIcon } from "./Icons";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Blue Creative home" className={cn("t-logo inline-block whitespace-nowrap text-blue", className)}>
      Blue Creative
    </Link>
  );
}

export function BracketLink({ href, children, className, onClick }: { href: string; children: string; className?: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={cn("t-p group inline-flex items-center gap-2 text-ink transition-colors hover:text-blue", className)}>
      <span className="text-[#878787] transition-transform duration-300 group-hover:-translate-x-0.5">[</span>
      <span>{children}</span>
      <span className="text-[#878787] transition-transform duration-300 group-hover:translate-x-0.5">]</span>
    </Link>
  );
}

export function CtaPill({ className, onClick, children = "Free Brand Audit" }: { className?: string; onClick?: () => void; children?: string }) {
  return (
    <Link
      href="/contact"
      onClick={onClick}
      className={cn("t-p group inline-flex h-[54px] items-center gap-3 rounded-pill bg-blue px-6 text-white transition-colors hover:bg-blue-deep", className)}
    >
      <span className="size-[7px] rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
      {children}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[78px] w-full max-w-[1440px] items-center justify-between px-5 md:h-[86px] md:px-10">
        <Logo />
        <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
          {nav.map((n) => (
            <BracketLink key={n.label} href={n.href}>
              {n.label}
            </BracketLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <CtaPill />
        </div>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="size-7" /> : <MenuIcon className="size-7" />}
        </button>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-[78px] z-40 flex flex-col justify-between bg-bg px-5 pb-8 pt-4 transition-opacity duration-300 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="t-h3 border-b border-line py-4 text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <CtaPill className="justify-center" onClick={() => setOpen(false)} />
      </div>
    </header>
  );
}
