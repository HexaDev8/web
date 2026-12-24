const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Discovery",
    title: "Share Your Idea",
    description:
      "Tell us what your business needs — a website, mobile app, Windows or macOS software, or branding — in a quick call or brief.",
    highlight: "Free 30-min consultation",
  },
  {
    step: "02",
    tag: "Preview First",
    title: "Design & Clear Plan",
    description:
      "Within 48–72 hours, we share clean visual previews and a transparent timeline so you know exactly what you are getting.",
    highlight: "No surprises or hidden fees",
  },
  {
    step: "03",
    tag: "Fast Sprints",
    title: "Build & Weekly Demos",
    description:
      "We build your project in focused weekly sprints and show you live progress so you can request tweaks as we go.",
    highlight: "2–4 week typical launch",
  },
  {
    step: "04",
    tag: "Always Here",
    title: "Launch & 24×7 Support",
    description:
      "We handle publishing, setup, and team walkthroughs — and stay one call away 24×7 whenever you need updates.",
    highlight: "Direct 24×7 care",
  },
] as const;

export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 2xl:max-w-[92rem] 2xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00A859]/25 bg-[#E6F8EF] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#00753C] uppercase">
            How We Work
          </span>
          <h2
            id="how-we-work-heading"
            className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-[#132227] sm:text-4xl"
          >
            From your first idea to live launch in 4 simple steps
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#42555B] sm:text-lg">
            We keep the process simple, fast, and transparent — so you can focus
            on running your business while we handle the rest.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#132227]/10 bg-[#F9FCFA] p-6 shadow-[0_12px_30px_-18px_rgba(19,34,39,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-[#00A859]/45 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#132227] text-sm font-extrabold text-[#5EF0A5] transition-colors group-hover:bg-[#00A859] group-hover:text-white">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-[#E6F8EF] px-3 py-1 text-[11px] font-bold tracking-wide text-[#007A3E] uppercase">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#132227]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475A60]">
                  {item.description}
                </p>
              </div>

              <p className="mt-5 border-t border-[#132227]/8 pt-3 text-xs font-bold text-[#007D41]">
                {item.highlight}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
