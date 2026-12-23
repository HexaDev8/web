import type { ServiceItem } from "@/data/services";

interface ServiceTabsProps {
  services: readonly ServiceItem[];
  activeIndex: number;
  isPaused: boolean;
  onSelect: (index: number) => void;
}

export function ServiceTabs({
  services,
  activeIndex,
  isPaused,
  onSelect,
}: ServiceTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="HexaDev Services"
      className="mt-5 flex gap-2 overflow-x-auto pb-2"
    >
      {services.map((service, idx) => {
        const isSelected = idx === activeIndex;
        return (
          <button
            key={service.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(idx)}
            className={`relative flex min-h-11 shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl border px-4 py-2.5 text-sm font-bold transition-all ${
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
  );
}
