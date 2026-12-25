"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { SERVICES as SERVICE_CARDS } from "@/app/data/services";

const NEXT_STEP_CARDS = [
  {
    id: "step-audit",
    eyebrow: "Step 01 • Discovery",
    title: "Book a Free Solution Blueprint",
    description:
      "Walk through your web, mobile, or Windows & macOS software requirements directly with a HexaDev architect and receive a clear sprint roadmap.",
    ctaLabel: "Request free blueprint",
    href: "#contact",
    icon: "globe",
  },
  {
    id: "step-mvp",
    eyebrow: "Step 02 • Fast Delivery",
    title: "Launch in Focused Agile Sprints",
    description:
      "Go from interactive Figma UI to production-grade code in 2–4 week milestones with transparent demos every week.",
    ctaLabel: "See our capabilities",
    href: "#service",
    icon: "mobile",
  },
  {
    id: "step-support",
    eyebrow: "Step 03 • Always-On Care",
    title: "Scale with 24×7 Direct Support",
    description:
      "Call +94 70 441 7871 or email hexadevsolutions@gmail.com anytime for feature upgrades, creative assets, and uptime care.",
    ctaLabel: "Call +94 70 441 7871",
    href: "tel:+94704417871",
    icon: "shield",
  },
] as const;

const SERVICES = SERVICE_CARDS.filter(
  (item) => !item.id.includes("video") && !item.tabLabel.toLowerCase().includes("video")
).map((item) => item.tabLabel);

function CurvedWaveDivider({
  fill,
  className = "",
}: {
  fill: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-16 lg:h-20"
      >
        <path
          d="M0,0 C420,84 1020,84 1440,0 L1440,84 L0,84 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

function StepCardIcon({ type }: { type: "globe" | "mobile" | "shield" }) {
  if (type === "globe") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M12 3a14 14 0 0 1 0 18" />
        <path d="M12 3a14 14 0 0 0 0 18" />
      </svg>
    );
  }
  if (type === "mobile") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
        <rect width="12" height="20" x="6" y="2" rx="2.5" />
        <path d="M11 18h2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function ContactUsSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const label = (event as CustomEvent<string>).detail;
      if (label && SERVICES.includes(label)) {
        setService(label);
      }
    };
    window.addEventListener("hexadev:select-service", onSelectService);
    return () =>
      window.removeEventListener("hexadev:select-service", onSelectService);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);
    setSummary(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!phone.trim() || !/^\+?[\d\s()-]{7,20}$/.test(phone.trim())) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg(
        "Please share a brief overview of your project (at least 10 characters)."
      );
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(
          data?.error || "Unable to send your message right now."
        );
      }

      const refNote = data?.refId ? ` (${data.refId})` : "";
      setSummary(
        `Thank you, ${fullName.trim()}! Your inquiry${refNote} has been sent — our team will get back to you promptly.`
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="next-steps"
      aria-labelledby="next-steps-heading"
      className="relative bg-white"
    >
      <CurvedWaveDivider fill="#0F1C20" />

      <div className="relative overflow-hidden bg-[#0F1C20] py-16 text-white sm:py-24">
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
              Choose how you want to engage — from a free architecture blueprint
              to rapid 2-week sprints and 24×7 engineering care.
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
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-block rounded-full bg-[#00A859]/20 px-3 py-1 text-[11px] font-bold tracking-wide text-[#5EF0A5] uppercase">
                      {card.eyebrow}
                    </span>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00A859]/15 text-[#3BE38E] transition-colors group-hover:bg-[#00A859] group-hover:text-white">
                      <StepCardIcon type={card.icon} />
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold tracking-tight sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B2C3C7]">
                    {card.description}
                  </p>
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
                  Share your project goals below or reach out directly via phone
                  or email — our team responds fast, 24×7.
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
                  <a
                    href="https://www.facebook.com/profile.php?id=61565608340008"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="HexaDev Solutions on Facebook"
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-[#0F1C20] text-white transition-colors hover:border-[#00A859] hover:bg-[#00A859] hover:text-white"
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
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-[#0F1C20] text-white transition-colors hover:border-[#00A859] hover:bg-[#00A859] hover:text-white"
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

                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="sf-contact-name"
                        className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase"
                      >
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
                      <label
                        htmlFor="sf-contact-email"
                        className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase"
                      >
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

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="sf-contact-phone"
                        className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase"
                      >
                        Phone number *
                      </label>
                      <input
                        id="sf-contact-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+94 70 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="min-h-12 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#758A90]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="sf-contact-service"
                        className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase"
                      >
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
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="sf-contact-message"
                      className="text-xs font-bold tracking-wide text-[#D7E5E2] uppercase"
                    >
                      Project brief *
                    </label>
                    <textarea
                      id="sf-contact-message"
                      rows={3}
                      required
                      placeholder="Describe your web app, mobile app, Windows/macOS tool, or brand goals..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-24 rounded-xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#758A90]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00A859] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,168,89,0.55)] transition-all hover:bg-[#008C4A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {submitting ? "Sending..." : "Submit Project Brief"}
                    </span>
                    {!submitting && <span aria-hidden="true">→</span>}
                  </button>

                  <div aria-live="polite" className="min-h-5">
                    {errorMsg && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-2.5 text-sm text-red-200"
                      >
                        {errorMsg}
                      </p>
                    )}
                    {summary && (
                      <div
                        role="status"
                        className="rounded-xl border border-[#00A859]/55 bg-[#00A859]/15 p-4 text-sm text-[#E8FFF2]"
                      >
                        <p className="font-semibold">{summary}</p>
                      </div>
                    )}
                  </div>
                </form>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-2xl border border-white/12 bg-[#0F1C20]">
                  <Image
                    src="https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/hero-developer.jpg"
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
                      No account-manager delays — collaborate directly with the
                      people building your software.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CurvedWaveDivider fill="#F4FBF7" className="-mt-px bg-[#0F1C20]" />
    </section>
  );
}
