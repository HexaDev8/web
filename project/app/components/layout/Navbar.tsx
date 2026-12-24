"use client";

import { useEffect, useRef, useState } from "react";
import {
  BrandLogo,
  CloseIcon,
  MenuHamburgerIcon,
} from "@/app/components/icons/HeroIcons";

const LEFT_LINKS = [
  { label: "Services", href: "#service" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "About Us", href: "#architecture" },
] as const;

const RIGHT_LINKS = [
  { label: "Projects", href: "#customers" },
  { label: "Contact", href: "#contact" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sf-enter-down relative z-50 mx-auto w-full max-w-6xl 2xl:max-w-[86rem]"
    >
      <div className="flex min-h-14 items-center justify-between rounded-full bg-[#0F1B1F] px-4 py-2 text-white shadow-[0_14px_34px_-12px_rgba(15,27,31,0.45)] sm:min-h-15 sm:px-7 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-9 2xl:min-h-17 2xl:px-12">
        {/* Desktop Left Links */}
        <nav
          aria-label="Primary left"
          className="hidden items-center lg:flex lg:justify-self-start lg:gap-6 xl:gap-8 2xl:gap-11"
        >
          {LEFT_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#C9D6D9] transition-colors hover:text-[#3CE892] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A859] 2xl:text-[15px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Brand Logo (Left on Mobile, Centered on Desktop) */}
        <a
          href="#top"
          aria-label="HexaDev Solutions Home"
          className="inline-flex shrink-0 items-center justify-center rounded-lg pl-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A859] lg:justify-self-center lg:pl-0"
        >
          <BrandLogo />
        </a>

        {/* Desktop Right Links */}
        <nav
          aria-label="Primary right"
          className="hidden items-center lg:flex lg:justify-self-end lg:gap-6 xl:gap-8 2xl:gap-11"
        >
          {RIGHT_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#C9D6D9] transition-colors hover:text-[#3CE892] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A859] 2xl:text-[15px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="hero-mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-10 touch-manipulation cursor-pointer items-center justify-center rounded-full bg-[#00A859] text-white shadow-[0_4px_14px_rgba(0,168,89,0.45)] transition-all duration-200 hover:bg-[#008E4B] active:scale-95 sm:size-11"
          >
            {mobileOpen ? (
              <CloseIcon className="size-5" />
            ) : (
              <MenuHamburgerIcon className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Floating Mobile Drawer Overlay (No Layout Shift) */}
      {mobileOpen && (
        <nav
          id="hero-mobile-menu"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-50 mt-3 rounded-[1.75rem] border border-white/10 bg-[#0F1B1F]/95 p-4 text-white shadow-[0_24px_50px_-12px_rgba(15,27,31,0.7)] backdrop-blur-xl lg:hidden"
        >
          <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#DCE8E6] transition-colors hover:bg-[#00A859]/20 hover:text-white active:bg-[#00A859]/30"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#3CE892]" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 border-t border-white/10 pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 w-full items-center justify-center rounded-full bg-[#00A859] px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(0,168,89,0.55)] transition-colors hover:bg-[#008F4C]"
            >
              Start Your Project
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
