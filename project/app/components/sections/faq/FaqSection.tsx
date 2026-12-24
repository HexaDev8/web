"use client";

import { useState } from "react";
import { FAQ_ITEMS, type FaqCategory } from "@/app/data/faq";

const CATEGORY_TABS: ReadonlyArray<{ id: FaqCategory; label: string }> = [
  { id: "all", label: "All Questions" },
  { id: "services", label: "What We Build" },
  { id: "support", label: "Timeline & Support" },
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>("all");

  const filteredItems =
    category === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-3.5 sm:px-6 2xl:max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00A859]/25 bg-[#E6F8EF] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#00753C] uppercase">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-3.5 text-[#00A859]"
              aria-hidden="true"
            >
              <path d="M12 2 20.66 7v10L12 22l-8.66-5V7L12 2Z" />
            </svg>
            <span>Answers &amp; Clarity</span>
          </span>

          <h2
            id="faq-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-[#132227] sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#46595F]">
            Simple, clear answers about our websites, mobile apps, Windows &amp;
            macOS software, and 24×7 support.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = tab.id === category;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition-all sm:text-sm ${
                  active
                    ? "border-[#00A859] bg-[#132227] text-white shadow-xs"
                    : "border-[#132227]/12 bg-[#F6FBF8] text-[#3B4E54] hover:border-[#00A859]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Native <details> Accordion List */}
        <div className="mt-8 divide-y divide-[#132227]/10 rounded-2xl border border-[#132227]/10 bg-white shadow-[0_12px_36px_-18px_rgba(19,34,39,0.12)]">
          {filteredItems.map((item, idx) => (
            <details
              key={item.id}
              name="hexadev-faq"
              open={idx === 0}
              className="group px-6 py-5 transition-colors open:bg-[#F7FCF9]"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-extrabold text-[#132227] marker:content-none sm:text-lg">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#00A859]/30 bg-[#E6F8EF] text-base font-extrabold text-[#007D41] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#00A859] group-open:text-white"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-[#42555B] sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
