import type { TechStackTile } from "@/app/data/techstack";

function HexagonIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2 20.66 7v10L12 22l-8.66-5V7L12 2Z" />
    </svg>
  );
}

interface TechStackCardProps {
  tile: TechStackTile;
}

export function TechStackCard({ tile }: TechStackCardProps) {
  return (
    <div className="group flex min-w-52 items-center gap-3.5 rounded-2xl border border-[#132227]/8 bg-white px-5 py-4 shadow-[0_8px_24px_-12px_rgba(19,34,39,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#00A859]/45">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F0] text-[#009914] transition-colors group-hover:bg-[#00A859] group-hover:text-white">
        <HexagonIcon className="size-5" />
      </span>
      <div>
        <p className="text-sm font-extrabold text-[#132227]">{tile.name}</p>
        <p className="text-xs font-medium text-[#576B71]">{tile.category}</p>
      </div>
    </div>
  );
}
