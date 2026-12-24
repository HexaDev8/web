# HexaDev Dark Next Steps & Contact Section Guide

This guide gives you everything needed to recreate the **Dark Next Steps & Direct Engineering Desk** section (curved wave entry/exit, `#0F1C20` dark slate background with emerald radial glow, 3 dark resource cards, and the validated project inquiry form + specialist portrait) in a Next.js + Tailwind CSS v4 project.

---

## 1. Required Asset

Place this image in `public/images/`:
- `public/images/contact-specialist.jpg`

---

## 2. CSS Form Validation (`app/globals.css`)

```css
input:user-invalid,
textarea:user-invalid,
select:user-invalid {
  border-color: #f87171;
}
```

---

## 3. Standalone Component (`NextStepsDarkSection.tsx`)

```tsx
"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const NEXT_STEP_CARDS = [
  {
    id: "step-audit",
    eyebrow: "Step 01 • Discovery",
    title: "Book a Free Solution Blueprint",
    description:
      "Walk through your web, mobile, or Windows software requirements directly with a HexaDev architect and receive a clear sprint roadmap.",
    ctaLabel: "Request free blueprint",
    href: "#contact",
  },
  {
    id: "step-mvp",
    eyebrow: "Step 02 • Fast Delivery",
    title: "Launch in Focused Agile Sprints",
    description:
      "Go from interactive Figma UI to production-grade code in 2–4 week milestones with transparent demos every week.",
    ctaLabel: "See our capabilities",
    href: "#solutions",
  },
  {
    id: "step-support",
    eyebrow: "Step 03 • Always-On Care",
    title: "Scale with 24×7 Direct Support",
    description:
      "Call +94 70 441 7871 or email hexadevsolutions@gmail.com anytime for feature upgrades, creative assets, and uptime care.",
    ctaLabel: "Call +94 70 441 7871",
    href: "tel:+94704417871",
  },
] as const;

const SERVICES = [
  "Web Development & Design",
  "Mobile App Development",
  "Windows Applications",
  "Graphic Designing & Brand UI",
  "Video Editing & Motion",
] as const;

function CurvedWaveDivider({ fill, className = "" }: { fill: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}>
      <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="block h-10 w-full sm:h-16 lg:h-20">
        <path d="M0,0 C420,84 1020,84 1440,0 L1440,84 L0,84 Z" fill={fill} />
      </svg>
    </div>
  );
}

export function NextStepsDarkSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please share a brief overview of your project (at least 10 characters).");
      return;
    }

    const refId = `HD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const subject = encodeURIComponent(`[HexaDev Inquiry ${refId}] ${service} — ${fullName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\nService: ${service}\n\nProject Brief:\n${message.trim()}`
    );

    setSummary(`Thank you, ${fullName.trim()}. Inquiry ${refId} is ready — our team responds 24×7.`);
    setMailtoHref(`mailto:hexadevsolutions@gmail.com?subject=${subject}&body=${body}`);
    setFullName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="next-steps" aria-labelledby="next-steps-heading" className="relative bg-white">
      <CurvedWaveDivider fill="#0F1C20" />

      <div className="relative overflow-hidden bg-[#0F1C20] py-16 text-white sm:py-24">
        {/* Ambient emerald radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#00A859]/16 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#5EF0A5] uppercase backdrop-blur-md">
              Next Steps • Start Today
            </span>
            <h2
              id="next-steps-heading"
              className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]"
            >
              Your digital product deep dive starts here
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B6C7CB] sm:text-lg">
              Choose how you want to engage — from a free architecture blueprint to rapid 2-week sprints and 24×7 engineering care.
            </p>
          </div>

          {/* 3-Column Dark Resource Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEXT_STEP_CARDS.map((card) => (
              <article
                key={card.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#16272D] p-6 text-white shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00A859]/60"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#00A859]/20 px-3 py-1 text-[11px] font-bold tracking-wide text-[#5EF0A5] uppercase">
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold tracking-tight sm:text-xl">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B2C3C7]">{card.description}</p>
                </div>
                <div className="mt-5 pt-2">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5EF0A5] underline-offset-4 group-hover:underline"
                  >
                    <span>{card.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Integrated Contact & Project Inquiry Card */}
          <div
            id="contact"
            className="mt-12 overflow-hidden rounded-[1.5rem] border border-white/12 bg-[#15262C] p-5 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)] sm:mt-14 sm:rounded-[2rem] sm:p-10 2xl:p-12"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-extrabold tracking-widest text-[#5EF0A5] uppercase">
                  Direct Engineering Desk
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Ready to build with HexaDev Solutions?
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B3C4C8] sm:text-base">
                  Share your project goals below or reach out directly via phone or email — our engineers respond fast, 24×7.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="tel:+94704417871"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-2 text-sm font-bold text-white transition-colors hover:border-[#00A859] hover:text-[#5EF0A5]"
                  >
                    +94 70 441 7871
                  </a>
                  <a
                    href="mailto:hexadevsolutions@gmail.com"
                    className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-white/15 bg-[#0F1C20] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-[#00A859] hover:text-[#5EF0A5] sm:px-4 sm:text-sm"
                  >
                    <span className="truncate">hexadevsolutions@gmail.com</span>
                  </a>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="sf-contact-name" className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase">
                        Full name *
                      </label>
                      <input
                        id="sf-contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="min-h-12 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#758A90]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="sf-contact-email" className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase">
                        Work email *
                      </label>
                      <input
                        id="sf-contact-email"
                        type="email"
                        inputMode="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="min-h-12 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#758A90]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="sf-contact-service" className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase">
                      Primary solution needed
                    </label>
                    <select
                      id="sf-contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="min-h-12 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white"
                    >
                      {SERVICES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="sf-contact-message" className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase">
                      Project brief *
                    </label>
                    <textarea
                      id="sf-contact-message"
                      rows={3}
                      required
                      placeholder="Describe your web app, mobile app, Windows tool, or brand goals..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-24 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#758A90]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00A859] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,168,89,0.55)] transition-all hover:bg-[#008C4A] cursor-pointer"
                  >
                    <span>Submit Project Brief</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <div aria-live="polite" className="min-h-5">
                    {errorMsg && (
                      <p role="alert" className="rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-2.5 text-sm text-red-200">
                        {errorMsg}
                      </p>
                    )}
                    {summary && mailtoHref && (
                      <div role="status" className="flex flex-col gap-2.5 rounded-xl border border-[#00A859]/55 bg-[#00A859]/15 p-4 text-sm text-[#E8FFF2]">
                        <p className="font-semibold">{summary}</p>
                        <a href={mailtoHref} className="inline-flex w-fit items-center rounded-lg bg-[#00A859] px-4 py-2 text-xs font-bold text-white hover:bg-[#008C4A]">
                          Launch Pre-Filled Email Client
                        </a>
                      </div>
                    )}
                  </div>
                </form>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-2xl border border-white/12 bg-[#0F1C20]">
                  <Image
                    src="/images/contact-specialist.jpg"
                    alt="HexaDev Solutions architect ready to collaborate on your software build"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#0F1C20]/90 p-4 backdrop-blur-md">
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5EF0A5] uppercase">
                      Talk Directly With Engineers
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      No account-manager delays — collaborate directly with the people building your software.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CurvedWaveDivider fill="#FFFFFF" className="-mt-px bg-[#0F1C20]" />
    </section>
  );
}
```
