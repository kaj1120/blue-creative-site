"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@/components/Icons";
import { cn } from "@/lib/cn";

/* ---------- Sticky section index (Motto-style "(01) Overview" rail) ---------- */

export function CaseIndex({ items }: { items: { id: string; n: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Case study sections" className="case-index">
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} className={cn("case-index-item", active === it.id && "is-active")}>
          <span className="case-index-n">({it.n})</span>
          <span>{it.label}</span>
        </a>
      ))}
    </nav>
  );
}

/* ---------- Browser frame with a long screenshot that scrolls by itself ---------- */

export function ScrollFrame({ src, alt, url, caption, height = 640, maxWidth, bg, embed }: { src: string; alt: string; url?: string; caption?: string; height?: number; maxWidth?: number; bg?: string; embed?: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [travel, setTravel] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    const measure = () => {
      const inner = img.parentElement?.clientHeight ?? height;
      setTravel(Math.max(0, img.getBoundingClientRect().height - inner));
    };
    if (img.complete) measure();
    img.addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(img);
    return () => {
      img.removeEventListener("load", measure);
      ro.disconnect();
    };
  }, [height]);

  // ~110px per second, so a long page takes a while and never feels frantic
  const duration = Math.max(12, Math.round(travel / 110));

  return (
    <figure className="case-figure">
      <div className={bg ? "scroll-stage" : undefined} style={bg ? { background: bg } : undefined}>
      <div className="browser-frame" style={maxWidth ? { maxWidth, margin: "0 auto" } : undefined}>
        <div className="browser-bar">
          <span className="browser-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          {url && (
            <a href={url} target="_blank" rel="noreferrer" className="browser-url">
              {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          )}
          {embed && (
            <button type="button" onClick={() => setLive((v) => !v)} className={cn("browser-live", live && "is-on")} aria-pressed={live}>
              <span className="browser-live-dot" aria-hidden />
              {live ? "Back to preview" : "Interact live"}
            </button>
          )}
        </div>
        {live && embed ? (
          <div className="scroll-viewport" style={{ height: Math.max(height, 720) }}>
            <iframe src={embed} title={alt} className="live-frame" loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
          </div>
        ) : (
        <div className="scroll-viewport" style={{ height }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- long page capture, sized by its container */}
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading="lazy"
            className="scroll-page"
            style={{ ["--travel" as string]: `-${travel}px`, ["--dur" as string]: `${duration}s` }}
          />
          <span className="scroll-hint" aria-hidden>
            Hover to pause
          </span>
        </div>
        )}
      </div>
      </div>
      {caption && <figcaption className="case-caption">{caption}</figcaption>}
    </figure>
  );
}
