"use client";

import { useEffect, useState } from "react";
import { SERVICES } from "@/data/services";
import { ServiceTabs } from "@/components/components/services/ServiceTabs";
import { ServicePreviewCard } from "@/components/components/services/ServicePreviewCard";
import { ServiceDetailsPanel } from "@/components/components/services/ServiceDetailsPanel";

export function ServiceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 5600);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];

  return (
    <section
      id="service"
      aria-labelledby="service-heading"
      className="sf-hero-gradient relative overflow-hidden py-14 sm:py-20"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12"
      >
        <div className="rounded-[1.5rem] border border-white/90 bg-white/70 p-3.5 shadow-[0_32px_90px_-22px_rgba(19,34,39,0.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-7 lg:p-9 2xl:p-12">
          {/* Header */}
          <div className="flex flex-col items-center justify-between gap-4 border-b border-[#132227]/8 pb-6 text-center lg:flex-row lg:text-left">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
                Everything Your Business Needs In One Place
              </p>
              <h2
                id="service-heading"
                className="mt-1 text-xl font-extrabold tracking-tight text-[#132227] sm:text-2xl"
              >
                See what&apos;s possible when websites, software, design, and
                video work together
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-[#132227]/12 bg-white px-3.5 py-1 text-xs font-bold text-[#3E5157] transition-colors hover:border-[#00A859] hover:text-[#007D41]"
            >
              <span>{isPaused ? "Resume auto-tour" : "Pause auto-tour"}</span>
            </button>
          </div>

          {/* Interactive Service Tabs */}
          <ServiceTabs
            services={SERVICES}
            activeIndex={activeIndex}
            isPaused={isPaused}
            onSelect={setActiveIndex}
          />

          {/* Active Service Panel */}
          <div
            key={activeService.id}
            role="tabpanel"
            className="sf-panel-enter mt-6 grid grid-cols-1 items-center gap-8 rounded-2xl bg-white p-5 shadow-[0_14px_40px_-18px_rgba(19,34,39,0.14)] sm:p-8 lg:grid-cols-12"
          >
            <ServicePreviewCard service={activeService} />
            <ServiceDetailsPanel service={activeService} />
          </div>
        </div>
      </div>
    </section>
  );
}
