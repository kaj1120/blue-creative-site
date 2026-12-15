"use client";

import { useState } from "react";
import { faq } from "@/content/site";
import { MinusIcon, PlusIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/cn";

type Item = { q: string; a: string };

export function FAQ({ items = faq }: { items?: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="flex flex-col gap-[14px]">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={f.q} variant="scale" delay={i * 60} className="rounded-[20px] bg-white">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              className="flex w-full items-center justify-between gap-6 px-6 py-7 text-left md:px-10"
            >
              <span className="t-h5 text-ink">{f.q}</span>
              <span className="relative size-6 shrink-0 text-ink">
                <PlusIcon className={cn("absolute inset-0 size-6 transition-all duration-300", isOpen ? "rotate-90 opacity-0" : "opacity-100")} />
                <MinusIcon className={cn("absolute inset-0 size-6 transition-all duration-300", isOpen ? "opacity-100" : "-rotate-90 opacity-0")} />
              </span>
            </button>
            <div id={`faq-${i}`} className={cn("grid transition-[grid-template-rows] duration-400 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="t-p px-6 pb-7 text-muted md:px-10">{f.a}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
