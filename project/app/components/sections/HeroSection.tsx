import Image from "next/image";
import type { CSSProperties } from "react";
import { Navbar } from "@/app/components/layout/Navbar";
import {
  CurlyLoopArrowIcon,
  SparkRaysDoodleIcon,
  StarIcon,
  SunburstDoodleIcon,
} from "@/app/components/icons/HeroIcons";

const HERO_IMAGE_SRC =
  "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/hero-developer.jpg";

/** Stagger delay helper for the CSS load-entrance animations */
const enterDelay = (ms: number) =>
  ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function HeroSection() {
  return (
    <div id="top" className="bg-[#132227] pb-3 sm:pb-5 lg:pb-6">
      <section
        aria-labelledby="hero-heading"
        className="sf-hero-recede relative flex min-h-[calc(100svh-0.75rem)] flex-col overflow-hidden rounded-b-[2rem] bg-white px-3.5 pt-3.5 text-[#132227] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:min-h-[calc(100svh-1.25rem)] sm:rounded-b-[3.5rem] sm:px-8 sm:pt-6 lg:min-h-[calc(100svh-1.5rem)] lg:rounded-b-[4.5rem] 2xl:px-12 2xl:pt-8"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between 2xl:max-w-[92rem]">
          <Navbar />

          {/* Hero Headline */}
          <div
            className="sf-enter-up relative mx-auto mt-6 max-w-4xl px-1 text-center sm:mt-8 lg:my-auto lg:pt-6 2xl:max-w-5xl"
            style={enterDelay(120)}
          >
            <SunburstDoodleIcon className="hexadev-spin-slow pointer-events-none absolute -top-5 left-0 hidden size-14 text-[#27D87B] md:block lg:-left-8 lg:size-18 xl:size-20 2xl:-left-14 2xl:size-24" />

            <h1
              id="hero-heading"
              className="text-balance font-extrabold tracking-tight text-[#0F1B1F] [font-size:clamp(1.75rem,4.1vw,4.35rem)] [line-height:1.11]"
            >
              <span className="block">Empowering Brands</span>
              <span className="relative inline-block">
                Through <span className="text-[#009914]">Creative</span> Solutions
                <SparkRaysDoodleIcon className="pointer-events-none absolute -right-8 bottom-1 hidden size-6 text-[#27D87B] sm:inline-block lg:-right-11 lg:size-8" />
              </span>
            </h1>
          </div>

          {/* 3-Column Responsive Hero Grid */}
          <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:mt-8 md:grid-cols-2 lg:mt-auto lg:grid-cols-12 lg:items-end lg:pt-4 2xl:gap-10">
            {/* Center Column: Portrait + Concentric Circles + Floating Dual-Pill CTA */}
            <div
              style={enterDelay(260)}
              className="sf-enter-zoom order-1 relative mx-auto flex w-full max-w-[340px] flex-col items-center justify-end pt-2 sm:max-w-[420px] md:col-span-2 lg:order-2 lg:col-span-4 2xl:max-w-[490px]">
              <CurlyLoopArrowIcon className="pointer-events-none absolute bottom-14 -left-2 z-20 hidden h-20 w-12 text-[#132227] sm:block lg:-left-7 lg:bottom-16 lg:h-22 lg:w-13 2xl:-left-10 2xl:h-26 2xl:w-16" />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 flex aspect-square w-[min(74vw,265px)] -translate-x-1/2 items-center justify-center rounded-full bg-[#F1F3F2] sm:w-[min(44svh,340px)] lg:w-[min(42svh,360px)] xl:w-[min(44svh,390px)] 2xl:w-[min(46svh,450px)]"
              >
                <div className="aspect-square w-[73%] rounded-full bg-[#E6E9E8]" />
              </div>

              <div className="relative z-10 aspect-[3/4] w-[min(62vw,235px)] overflow-hidden rounded-t-full sm:w-[min(36svh,290px)] lg:w-[min(35svh,315px)] xl:w-[min(37svh,345px)] 2xl:w-[min(39svh,395px)]">
                <Image
                  src={HERO_IMAGE_SRC}
                  alt="HexaDev software developer smiling while working on a silver MacBook"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 235px, (max-width: 1536px) 345px, 395px"
                  className="object-cover object-top"
                />
              </div>

              <div className="relative z-30 mb-3 -mt-11 flex max-w-full items-center justify-center gap-1.5 rounded-full border border-white/45 bg-[#132227]/60 p-1.5 shadow-[0_18px_38px_-12px_rgba(15,27,31,0.55)] backdrop-blur-md sm:mb-5 sm:-mt-13 sm:gap-2">
                <a
                  href="#contact"
                  className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#00A859] px-3.5 py-2 text-[11px] font-extrabold text-white shadow-[0_6px_18px_-4px_rgba(0,168,89,0.65)] transition-colors hover:bg-[#008F4C] sm:px-5 sm:text-sm 2xl:min-h-12 2xl:px-6 2xl:text-base"
                >
                  Start Your Project
                </a>
                <a
                  href="#service"
                  className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white/20 sm:px-5 sm:text-sm 2xl:min-h-12 2xl:px-6 2xl:text-base"
                >
                  Let&apos;s Collaborate
                </a>
              </div>
            </div>

            {/* Left Column: Description & Outline CTA */}
            <div
              style={enterDelay(420)}
              className="sf-enter-right order-2 flex flex-col items-center pb-2 text-center md:items-start md:pb-8 md:text-left lg:order-1 lg:col-span-4 lg:pb-14 xl:pb-16 2xl:pb-22">
              <div className="relative max-w-xs 2xl:max-w-sm">
                <SparkRaysDoodleIcon className="mx-auto mb-1 size-6 -rotate-90 text-[#27D87B] md:mx-0" />
                <p className="text-sm leading-relaxed text-[#45555A] sm:text-[15px] 2xl:text-base">
                  From web &amp; mobile app development to Windows software,
                  graphic design, and video editing, HexaDev delivers
                  innovative solutions that elevate your brand and drive
                  growth.
                </p>
              </div>

              <a
                href="#service"
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[#132227]/35 bg-white px-6 py-2.5 text-xs font-bold tracking-tight text-[#132227] transition-all hover:border-[#00A859] hover:bg-[#EBF9F2] hover:text-[#007D41] sm:mt-6 sm:text-sm 2xl:min-h-12 2xl:px-7 2xl:text-base"
              >
                Innovate Your Brand
              </a>
            </div>

            {/* Right Column: 24x7 Care Rating Badge */}
            <div
              style={enterDelay(520)}
              className="sf-enter-left order-3 flex flex-col items-center pb-6 text-center md:items-end md:pb-8 md:text-right lg:col-span-4 lg:pb-20 xl:pb-24 2xl:pb-28">
              <div
                className="flex items-center gap-1 text-[#00A859]"
                aria-label="5 out of 5 star client satisfaction"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="size-5 text-[#1ED760] 2xl:size-6" />
                ))}
              </div>
              <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F1B1F] sm:mt-2.5 sm:text-4xl 2xl:text-[2.65rem]">
                24&times;7 Care
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#54666B] sm:text-sm 2xl:text-base">
                Fast Delivery &amp; Support
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
