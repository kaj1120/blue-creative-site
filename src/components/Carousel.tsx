"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import { cn } from "@/lib/cn";

type Item = { src: string; href: string; alt: string };

/** Centre-focused card carousel used for "Recent Deliveries" on the homepage. */
export function Carousel({ items }: { items: Item[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(1);

  const scrollTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const child = el.children[i] as HTMLElement | undefined;
    if (!child) return;
    const left = child.offsetLeft - (el.clientWidth - child.clientWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // start centred on the first real card without animation
    const child = el.children[1] as HTMLElement | undefined;
    if (child) el.scrollLeft = child.offsetLeft - (el.clientWidth - child.clientWidth) / 2;
    const onScroll = () => {
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const h = c as HTMLElement;
        const d = Math.abs(h.offsetLeft + h.clientWidth / 2 - center);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setIndex(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const prev = () => scrollTo(Math.max(0, index - 1));
  const next = () => scrollTo(Math.min(items.length - 1, index + 1));

  return (
    <div className="relative">
      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-[10px] overflow-x-auto px-[calc(50vw-42vw)] py-2 md:gap-[12px] md:px-[calc(50vw-410px)]"
      >
        {items.map((it, i) => (
          <Link
            key={it.src}
            href={it.href}
            prefetch={false}
            className={cn(
              "relative block w-[84vw] shrink-0 snap-center overflow-hidden rounded-[20px] bg-white transition-opacity duration-500 md:w-[820px]",
              i === index ? "opacity-100" : "opacity-95",
            )}
            aria-label={it.alt}
          >
            <div className="relative aspect-[820/460] w-full">
              <Image src={it.src} alt={it.alt} fill sizes="(max-width: 768px) 84vw, 820px" className="object-cover object-center" priority={i <= 2} loading={i <= 3 ? "eager" : undefined} />
            </div>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous"
        className="absolute left-[calc(50%-390px)] top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40 md:flex"
      >
        <ChevronLeftIcon className="size-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next"
        className="absolute right-[calc(50%-390px)] top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40 md:flex"
      >
        <ChevronRightIcon className="size-5" />
      </button>
    </div>
  );
}
