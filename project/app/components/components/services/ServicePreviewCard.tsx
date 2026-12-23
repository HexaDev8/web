import Image from "next/image";
import type { ServiceItem } from "@/app/data/services";

interface ServicePreviewCardProps {
  service: ServiceItem;
}

export function ServicePreviewCard({ service }: ServicePreviewCardProps) {
  return (
    <div className="relative lg:col-span-7">
      <div className="overflow-hidden rounded-2xl border border-[#132227]/10 bg-[#132227] shadow-lg">
        {/* Browser Chrome Header */}
        <div className="flex items-center justify-between gap-2.5 border-b border-white/10 bg-[#0F1C20] px-3.5 py-2.5 sm:px-4">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#FF5F57]" />
            <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="size-2.5 rounded-full bg-[#28C840]" />
          </div>
          <span className="min-w-0 truncate rounded-full bg-[#00A859]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#5EF0A5] sm:px-3">
            HexaDev &bull; {service.tabLabel}
          </span>
          <span className="hidden shrink-0 text-[11px] font-semibold text-[#8EA2A8] sm:inline">
            Showcase
          </span>
        </div>

        {/* Service Preview Image */}
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={service.imageSrc}
            alt={service.imageAlt}
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1C20]/45 via-transparent to-transparent" />
        </div>
      </div>

      {/* Mobile 2-col grid, sm+ floating corner badges */}
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-0 sm:block">
        <div className="sf-float-slow flex items-center gap-2.5 rounded-xl border border-[#00A859]/30 bg-white px-3 py-2 shadow-lg sm:absolute sm:-top-4 sm:-right-3 sm:inline-flex sm:gap-3 sm:px-4 sm:py-2.5">
          <div className="min-w-0">
            <p className="truncate text-[10px] font-bold tracking-wider text-[#55686E] uppercase">
              {service.floatingMetrics[0].label}
            </p>
            <p className="text-xs font-extrabold text-[#132227] sm:text-sm">
              {service.floatingMetrics[0].value}
            </p>
          </div>
        </div>

        <div className="sf-float-delayed flex items-center gap-2.5 rounded-xl border border-[#132227]/12 bg-[#132227] px-3 py-2 text-white shadow-lg sm:absolute sm:-bottom-4 sm:left-5 sm:inline-flex sm:gap-3 sm:px-4 sm:py-2.5">
          <span
            className="size-2.5 shrink-0 rounded-full bg-[#00A859]"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="truncate text-[10px] font-bold tracking-wider text-[#9EB2B7] uppercase">
              {service.floatingMetrics[1].label}
            </p>
            <p className="text-xs font-extrabold text-[#5EF0A5] sm:text-sm">
              {service.floatingMetrics[1].value}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
