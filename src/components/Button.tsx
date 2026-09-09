import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { href: string; children: ReactNode; className?: string; dot?: boolean; external?: boolean };

/** Pill button with the small leading dot used across the site. */
export function Button({ href, children, className, dot = true, external }: Props) {
  const cls = cn("t-p group inline-flex h-[54px] items-center justify-center gap-3 rounded-pill bg-blue px-7 text-white transition-colors duration-200 hover:bg-blue-deep", className);
  const inner = (
    <>
      {dot && <span className="size-[7px] rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />}
      <span>{children}</span>
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
