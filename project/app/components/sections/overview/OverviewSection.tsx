"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { OVERVIEW_CHAPTERS } from "@/app/data/overview";

function AnimatedStatCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / 1100);
            setDisplayValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
            if (p < 1) rafId = requestAnimationFrame(step);
          };
          setDisplayValue(0);
          rafId = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      <span className="text-[#00A859]">{suffix}</span>
    </span>
  );
}

export function OverviewSection() {
  const stickyTopOffsets = ["xl:top-10", "xl:top-14", "xl:top-18"] as const;

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative bg-gradient-to-b from-white via-[#DFF6E9] to-white py-14 sm:py-24 2xl:py-28"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00A859]/25 bg-[#E6F8EF] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#00753C] uppercase">
            Why Businesses Choose HexaDev
          </span>
          <h2
            id="overview-heading"
            className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-[#132227] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]"
          >
            Everything your business needs to grow online
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#42555B] sm:text-lg">
            No tech headaches or confusing jargon — just reliable websites,
            mobile apps, shop software, and creative branding built to win
            customers.
          </p>
        </div>

        {/* Sticky Scroll-Stacking Chapters */}
        <div className="mt-12 flex flex-col gap-10 lg:mt-16 lg:gap-14">
          {OVERVIEW_CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.id}
              className={`relative rounded-[1.5rem] border border-[#132227]/10 bg-white p-5 shadow-[0_26px_70px_-24px_rgba(19,34,39,0.18)] sm:rounded-[2rem] sm:p-9 xl:sticky 2xl:p-12 ${stickyTopOffsets[idx] ?? "xl:top-12"
                }`}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#132227]/10 bg-[#132227]">
                    <Image
                      src={chapter.imageSrc}
                      alt={chapter.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-[#132227]/85 px-3 py-1 text-xs font-extrabold text-[#5EF0A5] backdrop-blur-md">
                      Step {chapter.stepLabel}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
                    {chapter.eyebrow}
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl">
                    {chapter.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#42555B] sm:text-base">
                    {chapter.summary}
                  </p>

                  {/* Animated Metric Banner */}
                  <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#00A859]/25 bg-gradient-to-r from-[#ECF9F2] via-[#F5FCF8] to-white p-5 sm:flex-row sm:items-center sm:gap-6">
                    <div className="text-4xl font-extrabold tracking-tight text-[#132227] sm:text-5xl">
                      <AnimatedStatCounter
                        target={chapter.statValue}
                        suffix={chapter.statSuffix}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#132227]">
                        {chapter.statLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-[#54686E]">
                        {chapter.statCaption}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <a
                      href={chapter.ctaHref}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-[#00A859] bg-white px-6 py-3 text-sm font-bold text-[#007D41] transition-all hover:bg-[#EBF9F2]"
                    >
                      <span>{chapter.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom 4-column Marketing Benefit Grid */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#132227]/8 pt-7 sm:grid-cols-2 lg:grid-cols-4">
                {chapter.subCards.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-2xl border border-[#132227]/8 bg-white p-5 shadow-[0_12px_32px_-14px_rgba(19,34,39,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00A859]/45"
                  >
                    <span className="inline-block rounded-full bg-[#E6F8EF] px-3 py-1 text-[11px] font-bold tracking-wide text-[#007A3E] uppercase">
                      {sub.tag}
                    </span>
                    <h4 className="mt-3 text-lg font-extrabold text-[#132227]">
                      {sub.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475A60]">
                      {sub.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
