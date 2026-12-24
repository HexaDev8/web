"use client";

import type { ServiceItem } from "@/app/data/services";

interface ServiceDetailsPanelProps {
  service: ServiceItem;
}

export function ServiceDetailsPanel({ service }: ServiceDetailsPanelProps) {
  const handleSelectForContact = () => {
    window.dispatchEvent(
      new CustomEvent("hexadev:select-service", { detail: service.tabLabel })
    );
  };

  return (
    <div className="lg:col-span-5">
      <span className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
        {service.eyebrow}
      </span>
      <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl">
        {service.headline}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[#42555B] sm:text-base">
        {service.summary}
      </p>

      <ul className="mt-5 space-y-2.5">
        {service.deliverables.map((item) => (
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
          onClick={handleSelectForContact}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00A859] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,168,89,0.55)] transition-all hover:bg-[#008C4A]"
        >
          <span>{service.primaryCta}</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
        <a
          href="#how-we-work"
          className="inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-sm font-bold text-[#007D41] transition-colors hover:bg-[#00A859]/10"
        >
          How we work
        </a>
      </div>
    </div>
  );
}
