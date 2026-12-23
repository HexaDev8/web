/**
 * Reusable inline SVG brand logo and decorative/UI icons for the Navbar & Hero.
 */

export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 180 78"
        className="h-9 w-auto sm:h-10"
        role="img"
        aria-label="HexaDev logo"
      >
        <g fill="#00A859">
          <path d="M8 10h11v18h14V10h11v42H33V36H19v16H8V10Z" />
          <path d="M52 10h30v9H63v7h16v9H63v8h19v9H52V10Z" />
          <path d="M87 10h12l10 14L124 4h11l-19 25 17 23h-12l-11-15-15 21H84l20-27L87 10Z" />
          <path d="M142 10h12l16 42h-11l-3-9h-16l-3 9h-11l16-42Zm1 25h10l-5-15-5 15Z" />
        </g>
        <path
          d="M95 60 88 67l7 7"
          fill="none"
          stroke="#9EB0B5"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="103"
          y="73"
          fill="#00A859"
          fontFamily="system-ui, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="1.5"
        >
          DEV
        </text>
        <path
          d="M153 60l7 7-7 7"
          fill="none"
          stroke="#9EB0B5"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function MenuHamburgerIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function StarIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
    </svg>
  );
}

export function SunburstDoodleIcon({ className = "size-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        {Array.from({ length: 18 }).map((_, idx) => {
          const angle = (idx * 20 * Math.PI) / 180;
          const x2 = 40 + Math.cos(angle) * 35;
          const y2 = 40 + Math.sin(angle) * 35;
          return <line key={idx} x1="40" y1="40" x2={x2} y2={y2} />;
        })}
      </g>
      <circle cx="40" cy="40" r="11" fill="currentColor" />
    </svg>
  );
}

export function SparkRaysDoodleIcon({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 14 21 5" />
      <path d="M7 20 33 18" />
      <path d="M6 26 23 32" />
    </svg>
  );
}

export function CurlyLoopArrowIcon({ className = "w-14 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 68 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M26 8 C 8 28, 10 56, 28 56 C 40 56, 40 42, 27 43 C 14 44, 14 78, 49 95" />
      <path d="M40 87 L 51 96 L 39 102" />
    </svg>
  );
}
