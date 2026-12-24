"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { TECH_STACK_TILES } from "@/app/data/techstack";
import { TechStackCard } from "@/app/components/components/techstack/TechStackCard";
import { ScrollReveal } from "@/app/components/components/motion/ScrollReveal";

export function TechStackSection() {
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);

  const loopTiles = [...TECH_STACK_TILES, ...TECH_STACK_TILES];

  // Smooth automatic marquee via float accumulator (prevents browser integer scrollLeft truncation)
  useEffect(() => {
    if (paused || isDragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    let pos = el.scrollLeft;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        pos += (dt / 16.67) * 0.85;
        if (pos >= halfWidth) {
          pos -= halfWidth;
        }
        el.scrollLeft = pos;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [paused, isDragging]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartScrollLeft.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = scrollerRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const delta = e.clientX - dragStartX.current;
    let nextScroll = dragStartScrollLeft.current - delta;

    // Wrap seamlessly at both ends so dragging left or right never hits a wall
    if (halfWidth > 0) {
      if (nextScroll <= 0) {
        nextScroll += halfWidth;
        dragStartScrollLeft.current += halfWidth;
      } else if (nextScroll >= halfWidth) {
        nextScroll -= halfWidth;
        dragStartScrollLeft.current -= halfWidth;
      }
    }

    el.scrollLeft = nextScroll;
  };

  const handlePointerEnd = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="bg-gradient-to-b from-[#CEF0DD] via-[#EAF9F1] to-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"
        >
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
              Trusted Engineering Stack
            </p>
            <h2
              id="tech-stack-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl"
            >
              Businesses of every size launch modern software on our proven stack
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#132227]/12 bg-[#F6FBF8] px-4 py-2 text-xs font-bold text-[#132227] transition-colors hover:border-[#00A859] hover:text-[#007D41]"
          >
            <span>{paused ? "Play stack ticker" : "Pause stack ticker"}</span>
          </button>
        </ScrollReveal>
      </div>

      {/* Manually scrollable + auto-scrolling horizontal marquee with faded side masks */}
      <ScrollReveal variant="fade-up" delay={150}>
        <div
          ref={scrollerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`sf-marquee-mask relative mt-8 flex w-full gap-4 overflow-x-auto px-4 py-3 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {loopTiles.map((tile, idx) => (
            <TechStackCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
