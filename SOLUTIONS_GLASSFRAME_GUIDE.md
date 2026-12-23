# HexaDev Solutions Glassframe Section Guide

This guide gives you everything needed to recreate the **Unified Digital Engineering Suite** frosted glassframe section (auto-cycling solution tabs, browser-chrome preview window, floating KPI chips, and deliverables panel) in a Next.js + Tailwind CSS v4 project.

---

## 1. Required Assets

Place these images in `public/images/`:
- `public/images/service-showcase.jpg`
- `public/images/about-team.jpg`

---

## 2. CSS Animations & Gradients (`app/globals.css`)

```css
.sf-hero-gradient {
  background: linear-gradient(180deg, #ffffff 0%, #eefaf4 52%, #ddf4e8 100%);
}

@keyframes sf-panel-fade {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes sf-tab-fill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes sf-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

.sf-tab-progress {
  transform-origin: left center;
}

@media (prefers-reduced-motion: no-preference) {
  .sf-panel-enter {
    animation: sf-panel-fade 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .sf-tab-progress {
    animation: sf-tab-fill 5.6s linear forwards;
  }

  .sf-float-slow {
    animation: sf-float 5.5s ease-in-out infinite;
  }

  .sf-float-delayed {
    animation: sf-float 6.2s ease-in-out 1.4s infinite;
  }
}
```

---

## 3. Standalone Component (`SolutionsGlassframeSection.tsx`)

```tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SERVICES = [
  {
    id: "web-development",
    tabLabel: "Web Platforms",
    eyebrow: "WEB DEVELOPMENT & DESIGNING",
    bladeHeadline: "Every digital storefront, engineered to convert.",
    summary:
      "Build fast, SEO, AEO, and GEO-ready websites, SaaS dashboards, and e-commerce portals structured with clean SOLID TypeScript architecture.",
    deliverables: [
      "Custom Next.js & React Full-Stack Platforms",
      "Technical SEO, AEO & JSON-LD Schema Graph",
      "Responsive Mobile-First Design Systems",
      "Secure Cloud APIs & Payment Gateways",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    primaryCta: "Explore Web Engineering",
    imageSrc: "/images/service-showcase.jpg",
    imageAlt: "HexaDev web application analytics dashboard preview",
    floatingMetrics: [
      { label: "Core Web Vitals", value: "99 / 100" },
      { label: "Sprint Delivery", value: "2–4 Weeks" },
    ],
  },
  {
    id: "mobile-apps",
    tabLabel: "Mobile Apps",
    eyebrow: "IOS & ANDROID APPLICATIONS",
    bladeHeadline: "Native-feel mobile experiences, always in reach.",
    summary:
      "Launch cross-platform Android and iOS applications with 60fps gestures, offline-first synchronization, biometric authentication, push notifications, and full store deployment.",
    deliverables: [
      "iOS & Android Unified Codebase",
      "Real-Time Cloud Sync & Push Alerts",
      "Offline Resilience & Secure Auth",
      "App Store & Google Play Publishing",
    ],
    stack: ["React Native", "Flutter", "Firebase", "REST / GraphQL"],
    primaryCta: "Explore Mobile Apps",
    imageSrc: "/images/service-showcase.jpg",
    imageAlt: "Cross-platform mobile application interface built by HexaDev",
    floatingMetrics: [
      { label: "User Rating", value: "4.9 ★ Avg" },
      { label: "Frame Rate", value: "60 FPS" },
    ],
  },
  {
    id: "windows-apps",
    tabLabel: "Windows Software",
    eyebrow: "WINDOWS DESKTOP APPLICATIONS",
    bladeHeadline: "Operations and POS workflows that run themselves.",
    summary:
      "Empower retail branches, clinics, and warehouses with custom Windows desktop software featuring instant thermal billing, barcode peripherals, and multi-branch cloud sync.",
    deliverables: [
      "Custom Windows 10/11 Desktop Software",
      "Retail POS, Billing & Inventory Control",
      "Local SQLite + Cloud Sync Resilience",
      "One-Click Signed Installer & Auto-Updates",
    ],
    stack: ["C# .NET", "WinUI", "Electron", "SQL Server", "SQLite"],
    primaryCta: "Explore Windows Software",
    imageSrc: "/images/service-showcase.jpg",
    imageAlt: "Windows desktop POS and enterprise software suite",
    floatingMetrics: [
      { label: "Checkout Speed", value: "3× Faster" },
      { label: "Offline Mode", value: "100% Ready" },
    ],
  },
  {
    id: "graphic-design",
    tabLabel: "Graphic & UI/UX",
    eyebrow: "GRAPHIC DESIGNING & BRAND UI",
    bladeHeadline: "Visual craft that makes your brand unforgettable.",
    summary:
      "Unite product interfaces and marketing campaigns with cohesive brand identities, interactive Figma prototypes, high-impact flyers, and social media design kits.",
    deliverables: [
      "Logo Marks & Complete Brand Guidelines",
      "Interactive Figma Product Prototypes",
      "Print Flyers, Packaging & Event Collateral",
      "High-Conversion Social Campaign Kits",
    ],
    stack: ["Figma", "Illustrator", "Photoshop", "Design Tokens"],
    primaryCta: "Explore Creative Design",
    imageSrc: "/images/about-team.jpg",
    imageAlt: "HexaDev creative designers collaborating on brand identity",
    floatingMetrics: [
      { label: "First Concepts", value: "48–72 Hrs" },
      { label: "Brand Craft", value: "100% Unique" },
    ],
  },
  {
    id: "video-editing",
    tabLabel: "Video & Motion",
    eyebrow: "VIDEO EDITING & MOTION GRAPHICS",
    bladeHeadline: "Every product story, cut to capture attention.",
    summary:
      "Turn complex software launches and brand announcements into crisp 4K promos, dynamic UI explainers, motion graphics, and high-retention social reels.",
    deliverables: [
      "Product Launch & SaaS Explainer Videos",
      "2D/3D Motion Titles & UI Callouts",
      "High-Retention Reels, Shorts & Ads",
      "Cinema Color Grading & Sound Design",
    ],
    stack: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    primaryCta: "Explore Video Studio",
    imageSrc: "/images/about-team.jpg",
    imageAlt: "HexaDev video post-production and motion studio",
    floatingMetrics: [
      { label: "Master Output", value: "4K 60fps" },
      { label: "Turnaround", value: "Rapid Cuts" },
    ],
  },
] as const;

export function SolutionsGlassframeSection() {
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
      id="solutions"
      aria-labelledby="solutions-heading"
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
                Unified Digital Engineering Suite
              </p>
              <h2
                id="solutions-heading"
                className="mt-1 text-xl font-extrabold tracking-tight text-[#132227] sm:text-2xl"
              >
                See what’s possible when code, design, and media work together
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#132227]/12 bg-white px-3.5 py-1 text-xs font-bold text-[#3E5157] transition-colors hover:border-[#00A859] hover:text-[#007D41] cursor-pointer"
            >
              <span>{isPaused ? "Resume auto-tour" : "Pause auto-tour"}</span>
            </button>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="HexaDev Solutions Suite"
            className="mt-5 flex gap-2 overflow-x-auto pb-2"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex min-h-11 shrink-0 items-center gap-2 overflow-hidden rounded-xl border px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#00A859] bg-[#132227] text-white shadow-md"
                      : "border-[#132227]/10 bg-white text-[#35474D] hover:border-[#00A859]/45 hover:bg-[#F3FBF7]"
                  }`}
                >
                  <span>{service.tabLabel}</span>
                  {isSelected && !isPaused && (
                    <span
                      key={service.id}
                      aria-hidden="true"
                      className="sf-tab-progress absolute inset-x-0 bottom-0 h-0.5 bg-[#00A859]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Panel */}
          <div
            key={activeService.id}
            role="tabpanel"
            className="sf-panel-enter mt-6 grid grid-cols-1 items-center gap-8 rounded-2xl bg-white p-5 shadow-[0_14px_40px_-18px_rgba(19,34,39,0.14)] sm:p-8 lg:grid-cols-12"
          >
            {/* Left Browser Window + Floating KPI Badges */}
            <div className="relative lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#132227]/10 bg-[#132227] shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0F1C20] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                    <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                    <span className="size-2.5 rounded-full bg-[#28C840]" />
                  </div>
                  <span className="rounded-full bg-[#00A859]/20 px-3 py-0.5 text-[11px] font-bold text-[#5EF0A5]">
                    HexaDev Cloud • {activeService.tabLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-[#8EA2A8]">
                    Live Preview
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={activeService.imageSrc}
                    alt={activeService.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1C20]/75 via-transparent to-transparent" />

                  <div className="absolute inset-x-4 bottom-3 flex flex-wrap gap-1.5">
                    {activeService.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/15 bg-[#0F1C20]/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile 2-col grid, sm+ floating corner badges */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-0 sm:block">
                <div className="sf-float-slow flex items-center gap-2.5 rounded-xl border border-[#00A859]/30 bg-white px-3 py-2 shadow-lg sm:absolute sm:-top-4 sm:-right-3 sm:inline-flex sm:gap-3 sm:px-4 sm:py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-bold tracking-wider text-[#55686E] uppercase">
                      {activeService.floatingMetrics[0].label}
                    </p>
                    <p className="text-xs font-extrabold text-[#132227] sm:text-sm">
                      {activeService.floatingMetrics[0].value}
                    </p>
                  </div>
                </div>

                <div className="sf-float-delayed flex items-center gap-2.5 rounded-xl border border-[#132227]/12 bg-[#132227] px-3 py-2 text-white shadow-lg sm:absolute sm:-bottom-4 sm:left-5 sm:inline-flex sm:gap-3 sm:px-4 sm:py-2.5">
                  <span className="size-2.5 shrink-0 rounded-full bg-[#00A859]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-bold tracking-wider text-[#9EB2B7] uppercase">
                      {activeService.floatingMetrics[1].label}
                    </p>
                    <p className="text-xs font-extrabold text-[#5EF0A5] sm:text-sm">
                      {activeService.floatingMetrics[1].value}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Deliverables & CTAs */}
            <div className="lg:col-span-5">
              <span className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
                {activeService.eyebrow}
              </span>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl">
                {activeService.bladeHeadline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#42555B] sm:text-base">
                {activeService.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-semibold text-[#132227]"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E6F8EF] text-[#009914]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00A859] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,168,89,0.55)] transition-all hover:bg-[#008C4A]"
                >
                  <span>{activeService.primaryCta}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#architecture"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-sm font-bold text-[#007D41] hover:bg-[#00A859]/10"
                >
                  How we engineer
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```
