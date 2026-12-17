"use client";

import { useEffect, useRef } from "react";
import type MatterJS from "matter-js";
import { heroTags } from "@/content/site";

/**
 * The blue "Services" panel from the hero. Like the original (which ships Matter.js),
 * the pills are rigid bodies dropped with gravity: random spawn every load, they stack
 * on each other and never overlap. Drag them around with the mouse.
 */
export function HeroTags() {
  const boxRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const pills = pillRefs.current.filter(Boolean) as HTMLSpanElement[];
    let cleanup = () => {};
    let disposed = false;
    // Matter.js is loaded after hydration so the physics engine never delays the first paint
    let Matter: typeof MatterJS | null = null;

    const run = () => {
      if (!Matter) return;
      cleanup();
      const W = box.clientWidth;
      const H = box.clientHeight;
      const label = box.querySelector<HTMLElement>("p");
      const floorY = label ? label.offsetTop - 10 : H - 48; // safe space above the "Services" label
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events } = Matter;
      const engine = Engine.create({ enableSleeping: true });
      engine.gravity.y = 1;
      const wall = { isStatic: true, restitution: 0.05, friction: 0.6 };
      const T = 400;
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, floorY + T / 2, W * 3, T, wall),
        Bodies.rectangle(-T / 2, H / 2, T, H * 6, wall),
        Bodies.rectangle(W + T / 2, H / 2, T, H * 6, wall),
      ]);

      const order = pills.map((_, i) => i).sort(() => Math.random() - 0.5);
      const bodies: Array<{ body: MatterJS.Body; el: HTMLSpanElement; w: number; h: number }> = [];
      const timers: number[] = [];
      order.forEach((idx, n) => {
        const el = pills[idx];
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const x = w / 2 + 12 + Math.random() * Math.max(1, W - w - 24);
        const y = -h - 40 - Math.random() * 120;
        const body = Bodies.rectangle(x, y, w, h, {
          chamfer: { radius: h / 2 - 1, quality: 2 },
          restitution: 0.12,
          friction: 0.45,
          frictionAir: 0.012,
          density: 0.002,
          angle: (Math.random() - 0.5) * 0.16,
          sleepThreshold: 40,
        });
        // high rotational inertia: pills tilt a little while falling but settle upright, never upside down
        Body.setInertia(body, body.inertia * 25);
        Body.setAngularVelocity(body, 0);
        const add = () => {
          Composite.add(engine.world, body);
          el.style.opacity = "1";
        };
        if (reduce) add();
        else timers.push(window.setTimeout(add, 150 + n * 110));
        bodies.push({ body, el, w, h });
      });

      const sync = () => {
        for (const b of bodies) {
          const { x, y } = b.body.position;
          b.el.style.transform = `translate(${x - b.w / 2}px, ${y - b.h / 2}px) rotate(${b.body.angle}rad)`;
        }
      };

      // Mouse drag (desktop only, so touch scrolling is never blocked)
      let mc: MatterJS.MouseConstraint | null = null;
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const mouse = Mouse.create(box);
        // Matter hijacks wheel + touch events; give them back to the page.
        const m = mouse as unknown as { mousewheel: EventListener; mousemove: EventListener; mousedown: EventListener; mouseup: EventListener };
        box.removeEventListener("wheel", m.mousewheel);
        box.removeEventListener("mousewheel", m.mousewheel);
        box.removeEventListener("DOMMouseScroll", m.mousewheel);
        box.removeEventListener("touchmove", m.mousemove);
        box.removeEventListener("touchstart", m.mousedown);
        box.removeEventListener("touchend", m.mouseup);
        mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.12, damping: 0.1, render: { visible: false } } });
        Composite.add(engine.world, mc);
        Events.on(mc, "startdrag", () => {
          box.style.cursor = "grabbing";
          resume();
        });
        Events.on(mc, "enddrag", () => (box.style.cursor = "grab"));
        box.style.cursor = "grab";
      }

      if (reduce) {
        for (let i = 0; i < 400; i++) Engine.update(engine, 1000 / 60);
        sync();
      }

      let raf = 0;
      let running = false;
      let last = 0;
      let inView = true;
      let acc = 0;
      const STEP = 1000 / 60;
      const loop = (t: number) => {
        acc += last ? Math.min(60, t - last) : STEP;
        last = t;
        let n = 0;
        while (acc >= STEP && n < 3) {
          Engine.update(engine, STEP);
          acc -= STEP;
          n++;
        }
        sync();
        const awake = bodies.some((b) => !b.body.isSleeping) || (mc && mc.body);
        if (awake && inView) raf = requestAnimationFrame(loop);
        else running = false;
      };
      const resume = () => {
        if (running) return;
        running = true;
        last = 0;
        raf = requestAnimationFrame(loop);
      };
      // keep the loop alive while pills are still being dropped
      const wake = window.setInterval(() => {
        if (bodies.some((b) => !b.body.isSleeping)) resume();
      }, 250);
      timers.push(window.setTimeout(() => window.clearInterval(wake), 150 + pills.length * 110 + 4000));
      resume();

      const io = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        if (inView) resume();
      });
      io.observe(box);

      cleanup = () => {
        timers.forEach(clearTimeout);
        window.clearInterval(wake);
        cancelAnimationFrame(raf);
        running = false;
        io.disconnect();
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    import("matter-js").then((m) => {
      if (disposed) return;
      Matter = m.default;
      run();
    });
    let w = box.clientWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(box.clientWidth - w) > 40) {
        w = box.clientWidth;
        pills.forEach((p) => (p.style.opacity = "0"));
        run();
      }
    });
    ro.observe(box);
    return () => {
      disposed = true;
      ro.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div ref={boxRef} className="relative aspect-[350/300] w-full touch-pan-y select-none overflow-hidden rounded-[16px] bg-blue-hero sm:aspect-[575/276]">
      {heroTags.map((t, i) => (
        <span
          key={t}
          ref={(el) => {
            pillRefs.current[i] = el;
          }}
          className="absolute left-0 top-0 inline-flex h-[34px] items-center whitespace-nowrap rounded-pill bg-white px-[14px] text-[14px] font-medium tracking-[-0.05em] text-[#002bba] opacity-0 will-change-transform md:h-[40px] md:px-[18px] md:text-[16px]"
          style={{ transform: "translate(-999px,-999px)" }}
        >
          {t}
        </span>
      ))}
      <p className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center text-[16px] font-medium text-white sm:text-[18px] md:bottom-2.5 md:text-[20px]">Services</p>
    </div>
  );
}
