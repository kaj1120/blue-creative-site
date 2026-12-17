"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "up" | "scale" | "fade" | "clip" | "slide";

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  delay?: number;
  variant?: Variant;
  threshold?: number;
  id?: string;
  style?: React.CSSProperties;
  /**
   * Above-the-fold content: play the same entrance as a CSS animation from first paint,
   * without waiting for JavaScript or scrolling. Keeps the page's main content (its LCP)
   * from staying invisible until hydration.
   */
  instant?: boolean;
};

/** Scroll-triggered appear effect (fade-up with blur, scale, clip-from-left, slide). */
export function Reveal({ as: Tag = "div", className, children, delay = 0, variant = "up", threshold = 0.15, id, style, instant = false }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || instant) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        }
      },
      { threshold: variant === "clip" ? 0 : threshold, rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, variant, instant]);
  if (variant === "clip") {
    // a fully clipped element never "intersects", so observe a plain wrapper and clip the child
    return (
      <Tag ref={ref} id={id} className="rv-wrap">
        <div className={cn("rv rv-clip h-full", instant && "rv-now", className)} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
          {children}
        </div>
      </Tag>
    );
  }
  return (
    <Tag ref={ref} id={id} className={cn("rv", `rv-${variant}`, instant && "rv-now", className)} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

type Segment = string | { text: string; className?: string };

type WordsProps = {
  as?: ElementType;
  className?: string;
  segments: Segment[];
  id?: string;
  delay?: number;
  /** keep the "\n" breaks only from md up (mobile wraps naturally) */
  mdBreaks?: boolean;
  /** Above-the-fold heading: animate from first paint, without waiting for JavaScript (see Reveal) */
  instant?: boolean;
};

/** Word-by-word blur/rise reveal, mirroring the original per-glyph text animation. */
export function RevealWords({ as: Tag = "h2", className, segments, id, delay = 0, mdBreaks = false, instant = false }: WordsProps) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || instant) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [instant]);

  let i = 0;
  return (
    <Tag ref={ref} id={id} className={cn("reveal-words", instant && "rv-now", className)} style={{ ["--d" as string]: `${delay}ms` }}>
      {segments.map((seg, si) => {
        const text = typeof seg === "string" ? seg : seg.text;
        const cls = typeof seg === "string" ? undefined : seg.className;
        if (text === "\n")
          return mdBreaks ? (
            <span key={si}>
              {" "}
              <br className="hidden md:block" />
            </span>
          ) : (
            <br key={si} />
          );
        const words = text.split(/(\s+)/);
        return (
          <span key={si} className={cls}>
            {words.map((w, wi) => {
              if (/^\s+$/.test(w)) return w;
              if (!w) return null;
              const idx = i++;
              return (
                <span key={wi} className="w" style={{ ["--i" as string]: idx }}>
                  {w}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
