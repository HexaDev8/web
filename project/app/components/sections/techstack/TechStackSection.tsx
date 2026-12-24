"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type WheelEvent,
} from "react";
import { TECH_STACK_TILES } from "@/app/data/techstack";
import { TechStackCard } from "@/app/components/components/techstack/TechStackCard";
import { ScrollReveal } from "@/app/components/components/motion/ScrollReveal";

function wrapOffset(value: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0;
  return ((value % loopWidth) + loopWidth) % loopWidth;
}

export function TechStackSection() {
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const firstHalf = firstHalfRef.current;
    const track = trackRef.current;
    if (!firstHalf || !track) return;

    const applyTransform = () => {
      const wrapped = wrapOffset(offsetRef.current, loopWidthRef.current);
      offsetRef.current = wrapped;
      track.style.transform = `translate3d(-${wrapped}px, 0, 0)`;
    };

    const measure = () => {
      loopWidthRef.current = firstHalf.getBoundingClientRect().width;
      applyTransform();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(firstHalf);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current && !draggingRef.current) {
        const w = loopWidthRef.current;
        if (w > 0) {
          offsetRef.current = wrapOffset(
            offsetRef.current + (dt / 16.67) * 0.85,
            w
          );
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const applyCurrentOffset = () => {
    const track = trackRef.current;
    if (!track) return;
    offsetRef.current = wrapOffset(offsetRef.current, loopWidthRef.current);
    track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const delta = e.clientX - dragStartXRef.current;
    offsetRef.current = dragStartOffsetRef.current - delta;
    applyCurrentOffset();
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    offsetRef.current += e.deltaX;
    applyCurrentOffset();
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

      {/* GPU-accelerated infinite marquee with seamless manual drag & trackpad swipe */}
      <ScrollReveal variant="fade-up" delay={150}>
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onWheel={handleWheel}
          className={`sf-marquee-mask relative mt-8 w-full touch-pan-y overflow-hidden py-3 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            <div
              ref={firstHalfRef}
              className="flex shrink-0 items-stretch gap-4 pr-4"
            >
              {TECH_STACK_TILES.map((tile) => (
                <TechStackCard key={`a-${tile.id}`} tile={tile} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-4 pr-4"
            >
              {TECH_STACK_TILES.map((tile) => (
                <TechStackCard key={`b-${tile.id}`} tile={tile} />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
