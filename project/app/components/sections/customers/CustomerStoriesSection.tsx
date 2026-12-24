"use client";

import Image from "next/image";
import { useState } from "react";
import { CUSTOMER_STORIES } from "@/app/data/customers";

export function CustomerStoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = CUSTOMER_STORIES[activeIndex] ?? CUSTOMER_STORIES[0];

  const handlePrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + CUSTOMER_STORIES.length) % CUSTOMER_STORIES.length
    );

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
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-[#132227]/12 bg-white text-[#132227] transition-colors hover:border-[#00A859] hover:bg-[#EBF9F2] hover:text-[#007D41]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer story"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-[#132227]/12 bg-white text-[#132227] transition-colors hover:border-[#00A859] hover:bg-[#EBF9F2] hover:text-[#007D41]"
            >
              →
            </button>
          </div>
        </div>

        {/* Client Story Selector Pills */}
        <div
          role="tablist"
          aria-label="Select customer case study"
          className="mt-7 flex flex-wrap gap-2"
        >
          {CUSTOMER_STORIES.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-bold transition-all ${
                  selected
                    ? "border-[#00A859] bg-[#E6F8EF] text-[#00753C] shadow-xs"
                    : "border-[#132227]/10 bg-[#F8FBF9] text-[#43565C] hover:border-[#00A859]/40"
                }`}
              >
                <span className="relative size-6 shrink-0 overflow-hidden rounded-md bg-white p-0.5 shadow-2xs">
                  <Image
                    src={item.logoSrc}
                    alt={`${item.company} logo`}
                    fill
                    sizes="24px"
                    className="object-contain"
                  />
                </span>
                <span>{item.company}</span>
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
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-[#132227]/10 bg-white p-1.5 shadow-xs">
                  <Image
                    src={story.logoSrc}
                    alt={`${story.company} logo`}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#132227]">
                    {story.author}
                  </p>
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
                <a
                  href={story.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#007D41] hover:underline"
                >
                  <span>Visit {story.websiteLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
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
              Delivered with HexaDev’s Unique Craft, Fast Delivery, and 24×7
              direct engineering support.
            </p>
          </aside>
        </article>
      </div>
    </section>
  );
}
