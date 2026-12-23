"use client";

import { useState } from "react";
import { TECH_STACK_TILES } from "@/app/data/techstack";
import { TechStackCard } from "@/app/components/components/techstack/TechStackCard";

export function TechStackSection() {
  const [paused, setPaused] = useState(false);
  const loopTiles = [...TECH_STACK_TILES, ...TECH_STACK_TILES];

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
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
        </div>
      </div>

      {/* Smooth horizontal marquee with faded side masks */}
      <div className="sf-marquee-mask relative mt-8 overflow-hidden py-3">
        <div
          className={`sf-marquee-track flex w-max items-center gap-4 px-4 ${
            paused ? "is-paused" : ""
          }`}
        >
          {loopTiles.map((tile, idx) => (
            <TechStackCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
