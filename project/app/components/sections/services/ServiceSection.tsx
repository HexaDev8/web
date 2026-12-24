"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SERVICES } from "@/app/data/services";
import { ServiceTabs } from "@/app/components/components/services/ServiceTabs";
import { ServicePreviewCard } from "@/app/components/components/services/ServicePreviewCard";
import { ServiceDetailsPanel } from "@/app/components/components/services/ServiceDetailsPanel";
import { ScrollReveal } from "@/app/components/components/motion/ScrollReveal";

const SWIPE_THRESHOLD_PX = 55;

export function ServiceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [transitionKey, setTransitionKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef<number | null>(null);

  const goToIndex = (nextIndex: number) => {
    const normalized = (nextIndex + SERVICES.length) % SERVICES.length;
    if (normalized === activeIndex) return;
    setDirection(normalized < activeIndex ? "backward" : "forward");
    setPreviousIndex(activeIndex);
    setActiveIndex(normalized);
    setTransitionKey((k) => k + 1);
  };

  // Auto-cycle services unless paused or dragging
  useEffect(() => {
    if (isPaused || isDragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        setDirection("forward");
        setPreviousIndex(prev);
        setTransitionKey((k) => k + 1);
        return (prev + 1) % SERVICES.length;
      });
    }, 5600);

    return () => window.clearInterval(timer);
  }, [isPaused, isDragging]);

  // Pointer swipe handlers (touch & trackpad/mouse drag)
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLElement && e.target.closest("a, button")) {
      return;
    }
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    // Apply gentle rubber-band resistance at the first and last card
    const atStart = activeIndex === 0 && delta > 0;
    const atEnd = activeIndex === SERVICES.length - 1 && delta < 0;
    setDragOffset(atStart || atEnd ? delta * 0.28 : delta);
  };

  const handlePointerEnd = () => {
    if (dragStartX.current === null) return;

    if (dragOffset < -SWIPE_THRESHOLD_PX && activeIndex < SERVICES.length - 1) {
      goToIndex(activeIndex + 1);
    } else if (dragOffset > SWIPE_THRESHOLD_PX && activeIndex > 0) {
      goToIndex(activeIndex - 1);
    }

    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <section
      id="service"
      aria-labelledby="service-heading"
      className="relative w-full overflow-hidden rounded-t-[2rem] bg-gradient-to-b from-white via-[#F1FBF5] to-[#CEF0DD] py-14 sm:rounded-t-[3rem] sm:py-20 lg:rounded-t-[3.75rem] lg:py-24"
    >

      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12"
      >
        {/* Minimal Section Header */}
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col items-center justify-between gap-4 text-center lg:flex-row lg:items-end lg:text-left"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#007D41] uppercase">
              Services
            </p>
            <h2
              id="service-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F1B1F] sm:text-3xl lg:text-[2.15rem]"
            >
              Everything your business needs, under one roof
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#132227]/12 bg-white px-4 py-1.5 text-xs font-semibold text-[#3E5157] transition-colors hover:border-[#00A859]/50 hover:text-[#007D41]"
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                isPaused ? "bg-zinc-400" : "bg-[#00A859]"
              }`}
            />
            <span>{isPaused ? "Resume tour" : "Auto-playing"}</span>
          </button>
        </ScrollReveal>

        {/* Minimal Service Tabs */}
        <ScrollReveal variant="fade-up" delay={100} className="mt-7 sm:mt-9">
          <ServiceTabs
            services={SERVICES}
            activeIndex={activeIndex}
            isPaused={isPaused}
            onSelect={goToIndex}
          />
        </ScrollReveal>

        {/* iOS-Style App-Switcher Swipe Deck */}
        <ScrollReveal variant="zoom-in" delay={160}>
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerLeave={handlePointerEnd}
            className={`relative mt-5 touch-pan-y select-none overflow-hidden py-3 ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div className="relative grid">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                const isOutgoing =
                  previousIndex !== null &&
                  idx === previousIndex &&
                  idx !== activeIndex;

                // While dragging, give live shrink + slide feedback
                const dragRatio = Math.min(1, Math.abs(dragOffset) / 180);
                const dragStyle = isDragging && isActive
                  ? {
                      transform: `translate3d(${dragOffset}px, 0, 0) scale(${1 - dragRatio * 0.14})`,
                      opacity: 1 - dragRatio * 0.25,
                      transition: "none",
                    }
                  : undefined;

                const animationClass = isDragging
                  ? ""
                  : isActive && transitionKey > 0
                    ? direction === "backward"
                      ? "sf-card-enter-from-right"
                      : "sf-card-enter-grow"
                    : isOutgoing
                      ? direction === "backward"
                        ? "sf-card-exit-left"
                        : "sf-card-exit-right"
                      : "";

                return (
                  <div
                    key={
                      isActive || isOutgoing
                        ? `${service.id}-${transitionKey}`
                        : service.id
                    }
                    role="tabpanel"
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 grid grid-cols-1 items-center gap-8 rounded-[1.75rem] border border-[#132227]/14 bg-white p-5 shadow-[0_24px_60px_-32px_rgba(19,34,39,0.16)] ring-1 ring-[#132227]/[0.04] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10 ${animationClass} ${
                      isActive
                        ? "z-20 opacity-100"
                        : isOutgoing
                          ? "z-10 pointer-events-none"
                          : "z-0 pointer-events-none opacity-0"
                    }`}
                    style={{
                      ...dragStyle,
                      willChange: "transform, opacity",
                    }}
                  >
                    <ServicePreviewCard service={service} />
                    <ServiceDetailsPanel service={service} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* iOS-Style Page Indicator Dots */}
          <div
            className="mt-4 flex items-center justify-center gap-2"
            aria-label="Service slide indicators"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`View ${service.tabLabel}`}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-7 bg-[#00A859]"
                      : "w-2 bg-[#132227]/18 hover:bg-[#00A859]/50"
                  }`}
                />
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
