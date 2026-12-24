# HexaDev Customer Success Stories Section Guide

This guide gives you everything needed to recreate the **Customer Success Stories** interactive case-study section (client selector pills, prev/next arrows, executive quote, impact badge, and Case Study Summary sidebar) in a Next.js + Tailwind CSS v4 project.

---

## 1. CSS Panel Transition (`app/globals.css`)

```css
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

@media (prefers-reduced-motion: no-preference) {
  .sf-panel-enter {
    animation: sf-panel-fade 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
```

---

## 2. Standalone Component (`CustomerStoriesSection.tsx`)

```tsx
"use client";

import { useState } from "react";

const CUSTOMER_STORIES = [
  {
    id: "lankafresh",
    company: "LankaFresh Distributors",
    industry: "Retail & Multi-Branch Distribution",
    headline:
      "LankaFresh accelerates branch checkout 3× with a custom Windows POS and live web portal",
    quote:
      "HexaDev built both our offline-capable Windows billing software and our wholesale web portal ahead of schedule. Whenever we needed an adjustment, their 24×7 team responded within minutes.",
    author: "Kasun Perera",
    role: "Operations Director",
    impactMetric: "3× Faster Checkout",
    aboutClient:
      "Regional distribution network managing daily invoicing, thermal receipts, and multi-warehouse inventory.",
    productsUsed: ["Windows Applications", "Web Development", "24×7 Support"],
  },
  {
    id: "velora",
    company: "Velora Studio",
    industry: "D2C Lifestyle & Creative Commerce",
    headline:
      "Velora doubles inbound online inquiries with an SEO-engineered web platform and launch video suite",
    quote:
      "From brand graphics and 4K launch reels to a blazing-fast Next.js website, HexaDev truly lives up to 'Create the creativity.' Our organic inquiries doubled in month one.",
    author: "Nadia Fernando",
    role: "Founder & Creative Lead",
    impactMetric: "2.4× Organic Leads",
    aboutClient:
      "Modern consumer brand uniting digital commerce, visual storytelling, and high-speed mobile shopping.",
    productsUsed: ["Web Designing", "Graphic Designing", "Video Editing"],
  },
  {
    id: "quickmove",
    company: "QuickMove Logistics",
    industry: "Courier & Fleet Operations",
    headline:
      "QuickMove powers real-time parcel tracking across Android and iOS with a 4.9★ driver rating",
    quote:
      "Their mobile app architecture is rock-solid. Clean code, thumb-friendly mobile UI, and reliable real-time GPS updates that our drivers adopted on day one.",
    author: "Rohan Silva",
    role: "Head of Product",
    impactMetric: "4.9 ★ App Rating",
    aboutClient:
      "Last-mile logistics operator connecting dispatchers, couriers, and retail recipients in real time.",
    productsUsed: ["Mobile App Development", "Cloud API Sync", "UI/UX Design"],
  },
] as const;

export function CustomerStoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = CUSTOMER_STORIES[activeIndex] ?? CUSTOMER_STORIES[0];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + CUSTOMER_STORIES.length) % CUSTOMER_STORIES.length);

  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % CUSTOMER_STORIES.length);

  return (
    <section
      id="customers"
      aria-labelledby="customers-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00A859]/25 bg-[#E6F8EF] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#00753C] uppercase">
              Customer Success Stories
            </span>
            <h2
              id="customers-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#132227] sm:text-4xl"
            >
              Real businesses scaling faster with HexaDev Solutions
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer story"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-[#132227]/12 bg-white text-[#132227] transition-colors hover:border-[#00A859] hover:bg-[#EBF9F2] hover:text-[#007D41] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer story"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-[#132227]/12 bg-white text-[#132227] transition-colors hover:border-[#00A859] hover:bg-[#EBF9F2] hover:text-[#007D41] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        {/* Client Story Selector Pills */}
        <div role="tablist" aria-label="Select customer case study" className="mt-7 flex flex-wrap gap-2">
          {CUSTOMER_STORIES.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                  selected
                    ? "border-[#00A859] bg-[#E6F8EF] text-[#00753C] shadow-xs"
                    : "border-[#132227]/10 bg-[#F8FBF9] text-[#43565C] hover:border-[#00A859]/40"
                }`}
              >
                {item.company}
              </button>
            );
          })}
        </div>

        {/* Active Story Card + Case Study Summary Sidebar */}
        <article
          key={story.id}
          role="tabpanel"
          className="sf-panel-enter mt-6 grid grid-cols-1 gap-8 rounded-[2rem] border border-[#132227]/10 bg-gradient-to-br from-[#F4FBF7] via-white to-[#ECF9F2] p-6 shadow-[0_20px_56px_-22px_rgba(19,34,39,0.16)] sm:p-10 lg:grid-cols-12"
        >
          {/* Left Narrative */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#00A859] px-3.5 py-1 text-xs font-extrabold text-white">
                  {story.impactMetric}
                </span>
                <span className="text-xs font-bold tracking-wide text-[#52656B] uppercase">
                  {story.industry}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl">
                {story.headline}
              </h3>

              <blockquote className="mt-5 border-l-4 border-[#00A859] pl-4 text-base leading-relaxed font-medium text-[#2F4147] italic">
                “{story.quote}”
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#132227]/10 pt-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-full bg-[#132227] text-sm font-extrabold text-[#5EF0A5]"
                >
                  {story.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#132227]">{story.author}</p>
                  <p className="text-xs font-medium text-[#54686E]">
                    {story.role}, {story.company}
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00A859] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,168,89,0.55)] transition-all hover:bg-[#008C4A]"
              >
                <span>Build a similar solution</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="flex flex-col justify-between rounded-2xl border border-[#132227]/10 bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#132227]/8 pb-4">
                <span className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
                  Case Study Summary
                </span>
                <span className="text-sm text-[#00A859]" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </div>

              <div className="mt-4">
                <h4 className="text-xs font-extrabold tracking-wider text-[#54686E] uppercase">
                  About {story.company}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#35474D]">
                  {story.aboutClient}
                </p>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-extrabold tracking-wider text-[#54686E] uppercase">
                  HexaDev Solutions Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {story.productsUsed.map((prod) => (
                    <span
                      key={prod}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#00A859]/25 bg-[#EBF9F2] px-3 py-1.5 text-xs font-bold text-[#00753C]"
                    >
                      {prod}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-[#F6FBF8] px-4 py-3 text-xs font-semibold text-[#3F5359]">
              Delivered with HexaDev’s Unique Craft, Fast Delivery, and 24×7 direct engineering support.
            </p>
          </aside>
        </article>
      </div>
    </section>
  );
}
```
