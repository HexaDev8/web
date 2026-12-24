import type { TechStackTile } from "@/app/data/techstack";

function TechLogo({ id }: { id: string }) {
  switch (id) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#000000" />
          <path d="M8.5 16.2V8.2l8.2 10.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.6 8.2v5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "react":
    case "rn":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00D8FF" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <path d="M14.3 2 4.5 11.8l3 3L20.3 2h-6Z" fill="#54C5F8" />
          <path d="M14.3 11.2 9.1 16.4l3 3 8.2-8.2h-6Z" fill="#54C5F8" />
          <path d="m12.1 19.4 2.2 2.6h6l-5.2-5.4-3 2.8Z" fill="#01579B" />
        </svg>
      );
    case "dotnet":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#512BD4" />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.2"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            .NET
          </text>
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" fill="#336791" fillOpacity="0.15" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <path d="M5.2 17.5 8 3.6c.2-.9 1.4-1 1.8-.2l2.6 4.9-7.2 9.2Z" fill="#FFA000" />
          <path d="M5.2 17.5 15.5 5.3c.7-.6 1.8-.2 1.9.7l1.8 11.5-7 3.9c-.4.2-.9.2-1.3 0l-5.7-3.9Z" fill="#FFCA28" />
          <path d="m5.2 17.5 7.2-9.2 1.6 3.1-8.8 6.1Z" fill="#F57C00" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
        </svg>
      );
    case "adobe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="3.5" fill="#FF0000" />
          <path d="M13.6 7H17v10l-3.4-10ZM10.4 7H7v10l3.4-10ZM12 10.9l2.2 6.1h-1.6l-.6-1.9h-1.4L12 10.9Z" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
          <path d="M8.5 11h5M11 8.5v5" />
        </svg>
      );
  }
}

interface TechStackCardProps {
  tile: TechStackTile;
}

export function TechStackCard({ tile }: TechStackCardProps) {
  return (
    <div className="group flex min-w-52 shrink-0 items-center gap-3.5 rounded-2xl border border-[#132227]/12 bg-white px-5 py-4 shadow-[0_8px_24px_-12px_rgba(19,34,39,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#132227]/25">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F8]">
        <TechLogo id={tile.id} />
      </span>
      <div>
        <p className="text-sm font-extrabold text-[#132227]">{tile.name}</p>
        <p className="text-xs font-medium text-[#576B71]">{tile.category}</p>
      </div>
    </div>
  );
}
