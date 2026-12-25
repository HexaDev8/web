const FOOTER_COLUMNS = [
  {
    title: "Solutions Suite",
    links: [
      { label: "Websites & Online Stores", href: "#service" },
      { label: "iPhone & Android Apps", href: "#service" },
      { label: "Windows & macOS Software", href: "#service" },
      { label: "Graphic & Brand Design", href: "#service" },
    ],
  },
  {
    title: "Why HexaDev",
    links: [
      { label: "Why Businesses Choose Us", href: "#overview" },
      { label: "Our Tech Stack", href: "#tech-stack" },
      { label: "Customer Success Stories", href: "#customers" },
      { label: "How We Work", href: "#how-we-work" },
      { label: "Frequently Asked Questions", href: "#faq" },
    ],
  },
  {
    title: "Connect & Support",
    links: [
      { label: "Start Free Consultation", href: "#contact" },
      { label: "24×7 Direct Support", href: "#contact" },
      { label: "Call +94 70 441 7871", href: "tel:+94704417871" },
      {
        label: "hexadevsolutions@gmail.com",
        href: "mailto:hexadevsolutions@gmail.com",
      },
    ],
  },
] as const;

function FooterBrandLogo() {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 180 78"
        className="h-9 w-auto sm:h-10"
        role="img"
        aria-label="HexaDev logo"
      >
        <g fill="#009914">
          <path d="M8 10h11v18h14V10h11v42H33V36H19v16H8V10Z" />
          <path d="M52 10h30v9H63v7h16v9H63v8h19v9H52V10Z" />
          <path d="M87 10h12l10 14L124 4h11l-19 25 17 23h-12l-11-15-15 21H84l20-27L87 10Z" />
          <path d="M142 10h12l16 42h-11l-3-9h-16l-3 9h-11l16-42Zm1 25h10l-5-15-5 15Z" />
        </g>
        <path
          d="M95 60 88 67l7 7"
          fill="none"
          stroke="#6E777A"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="103"
          y="73"
          fill="#009914"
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
          stroke="#6E777A"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#F4FBF7] text-[#132227]">
      {/* Pre-Footer Conversion Banner */}
      <div className="mx-auto max-w-7xl px-3.5 pt-12 sm:px-6 sm:pt-14 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#00A859]/25 bg-white p-6 shadow-[0_14px_40px_-18px_rgba(19,34,39,0.12)] sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#007D41] uppercase">
              Create the creativity
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#132227]">
              Start building your next software or creative project today.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00A859] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,168,89,0.55)] transition-all hover:bg-[#008C4A]"
            >
              <span>Start Your Project</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="tel:+94704417871"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-[#00A859] bg-white px-6 py-3 text-sm font-bold text-[#007D41] transition-all hover:bg-[#EBF9F2]"
            >
              Call +94 70 441 7871
            </a>
          </div>
        </div>

        {/* 4-Column Enterprise Directory */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" aria-label="HexaDev Solutions Home">
              <FooterBrandLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#45585E]">
              HexaDev Solutions builds modern websites, iOS &amp; Android mobile
              apps, Windows &amp; macOS desktop software, and brand designs with
              24×7 support.
            </p>

            <div className="mt-5 space-y-2 text-sm font-bold text-[#132227]">
              <a
                href="tel:+94704417871"
                className="flex items-center gap-2 hover:text-[#007D41]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 text-[#00A859]"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <span>+94 70 441 7871</span>
              </a>
              <a
                href="mailto:hexadevsolutions@gmail.com"
                className="flex items-center gap-2 hover:text-[#007D41]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 text-[#00A859]"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>hexadevsolutions@gmail.com</span>
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/profile.php?id=61565608340008"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HexaDev Solutions on Facebook"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-[#132227]/12 bg-white text-[#132227] transition-all hover:border-[#00A859] hover:bg-[#00A859] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4.5"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V11H7.6v3h2.7v8h3.2Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/hexadev_solutions?gwpx=MWtvdGs2anBudnQzYg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HexaDev Solutions on Instagram"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-[#132227]/12 bg-white text-[#132227] transition-all hover:border-[#00A859] hover:bg-[#00A859] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4.5"
                  aria-hidden="true"
                >
                  <rect width="18" height="18" x="3" y="3" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 min-[440px]:grid-cols-2 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-extrabold tracking-widest text-[#132227] uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm font-medium text-[#43565C] transition-colors hover:text-[#007D41] hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deep Slate Global Legal & Region Strip */}
      <div className="bg-[#132227] px-4 py-5 text-xs text-[#C7D6D9]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row sm:px-2 lg:px-4 2xl:max-w-[92rem] 2xl:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-3.5 text-[#00A859]"
              aria-hidden="true"
            >
              <path d="M12 2 20.66 7v10L12 22l-8.66-5V7L12 2Z" />
            </svg>
            <span className="font-bold text-white">
              Sri Lanka • Serving Clients Worldwide
            </span>
            <span aria-hidden="true">•</span>
            <span>Unique • Fast Delivery • 24×7 Support</span>
          </div>
          <p>© 2026 HexaDev Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
