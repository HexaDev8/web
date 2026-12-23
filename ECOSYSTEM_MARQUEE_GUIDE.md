# HexaDev Trusted Engineering Stack Marquee Guide

This guide provides everything needed to recreate the **Trusted Engineering Stack** horizontal scrolling marquee section (with faded edge masks, hover-lift cards, `prefers-reduced-motion` support, and Pause/Play control) in a Next.js + Tailwind CSS v4 project.

---

## 1. CSS Marquee & Edge Mask (`app/globals.css`)

```css
@keyframes sf-marquee-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.sf-marquee-mask {
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 8%,
    #000 92%,
    transparent 100%
  );
}

@media (prefers-reduced-motion: no-preference) {
  .sf-marquee-track {
    animation: sf-marquee-scroll 30s linear infinite;
  }

  .sf-marquee-track.is-paused {
    animation-play-state: paused;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sf-marquee-track {
    flex-wrap: wrap;
    width: auto;
    justify-content: center;
  }
}
```

---

## 2. Standalone Component (`PartnerEcosystemSection.tsx`)

```tsx
"use client";

import { useState } from "react";

const ECOSYSTEM_TILES = [
  { id: "nextjs", name: "Next.js 16", category: "Web Cloud" },
  { id: "react", name: "React & TypeScript", category: "Frontend" },
  { id: "rn", name: "React Native", category: "Mobile" },
  { id: "flutter", name: "Flutter SDK", category: "iOS & Android" },
  { id: "dotnet", name: "C# .NET Desktop", category: "Windows Apps" },
  { id: "postgres", name: "PostgreSQL", category: "Data Layer" },
  { id: "firebase", name: "Firebase Cloud", category: "Real-Time" },
  { id: "figma", name: "Figma Systems", category: "UI/UX Craft" },
  { id: "adobe", name: "Adobe Creative", category: "Graphic & Video" },
  { id: "seo", name: "SEO • AEO • GEO", category: "Search & AI" },
] as const;

function HexagonIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2 20.66 7v10L12 22l-8.66-5V7L12 2Z" />
    </svg>
  );
}

export function PartnerEcosystemSection() {
  const [paused, setPaused] = useState(false);
  const loopTiles = [...ECOSYSTEM_TILES, ...ECOSYSTEM_TILES];

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
              Trusted Engineering Stack
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl"
            >
              Businesses of every size launch modern software on our proven stack
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-[#132227]/12 bg-[#F6FBF8] px-4 py-2 text-xs font-bold text-[#132227] transition-colors hover:border-[#00A859] hover:text-[#007D41] cursor-pointer"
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
            <div
              key={`${tile.id}-${idx}`}
              className="group flex min-w-52 items-center gap-3.5 rounded-2xl border border-[#132227]/8 bg-white px-5 py-4 shadow-[0_8px_24px_-12px_rgba(19,34,39,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#00A859]/45"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F0] text-[#009914] transition-colors group-hover:bg-[#00A859] group-hover:text-white">
                <HexagonIcon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[#132227]">
                  {tile.name}
                </p>
                <p className="text-xs font-medium text-[#576B71]">
                  {tile.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```
