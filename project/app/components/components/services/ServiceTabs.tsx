import type { ServiceItem } from "@/app/data/services";

function ServiceTabIcon({
  id,
  className = "size-4 shrink-0",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "web-development":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14 14 0 0 1 0 19 14 14 0 0 1 0-19Z" />
          <path d="M4.6 7.5h14.8" />
          <path d="M4.6 16.5h14.8" />
        </svg>
      );
    case "mobile-apps":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <circle cx="12" cy="18" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "desktop-apps":
    case "windows-apps":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="4" width="19" height="13" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 17v3" />
        </svg>
      );
    case "graphic-design":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 19 19 12l-1.5-1.5-7 7L12 19Z" />
          <path d="M17.5 10.5 15 4 3 3l1 12 6.5 2.5" />
          <path d="m3 3 7.5 7.5" />
          <circle cx="11.5" cy="11.5" r="1.7" />
        </svg>
      );
  }
}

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
            <ServiceTabIcon
              id={service.id}
              className={`size-4 shrink-0 ${
                isSelected ? "text-[#3CE892]" : "text-[#00A859]"
              }`}
            />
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
