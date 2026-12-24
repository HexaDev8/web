export interface OverviewSubCard {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
}

export interface OverviewChapter {
  readonly id: string;
  readonly stepLabel: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly statValue: number;
  readonly statSuffix: string;
  readonly statLabel: string;
  readonly statCaption: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly subCards: readonly OverviewSubCard[];
}

export const OVERVIEW_CHAPTERS: readonly OverviewChapter[] = [
  {
    id: "overview-growth",
    stepLabel: "01 / 03",
    eyebrow: "GROW YOUR BUSINESS",
    headline: "Turn visitors into paying customers, effortlessly.",
    summary:
      "Your website and mobile app work like your best 24-hour salesperson — fast to load, easy for anyone to use, and built to rank higher on Google so new customers find you first.",
    statValue: 99,
    statSuffix: "%",
    statLabel: "On-time launch & reliable performance across every device",
    statCaption: "Built so your business never misses a customer inquiry or sale.",
    ctaLabel: "Grow your business with us",
    ctaHref: "#contact",
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-web.jpg",
    imageAlt: "Modern business website and growth dashboard",
    subCards: [
      {
        id: "ov-leads",
        tag: "More Leads",
        title: "Get Found on Google",
        description:
          "Structured so local and global customers discover your business first.",
      },
      {
        id: "ov-speed",
        tag: "Fast & Smooth",
        title: "Zero Waiting Time",
        description:
          "Pages and apps open instantly, keeping visitors engaged and ready to buy.",
      },
      {
        id: "ov-trust",
        tag: "Trust & Safety",
        title: "Safe & Dependable",
        description:
          "Protected customer data and rock-solid reliability you can count on.",
      },
      {
        id: "ov-mobile",
        tag: "Mobile Ready",
        title: "Looks Great Everywhere",
        description:
          "Designed to shine on every phone, tablet, and desktop screen.",
      },
    ],
  },
  {
    id: "overview-connected",
    stepLabel: "02 / 03",
    eyebrow: "ONE UNIFIED TEAM",
    headline: "Your website, mobile app, and shop software — all connected.",
    summary:
      "Stop wasting time coordinating different freelancers. HexaDev connects your online store, customer mobile app, and Windows & macOS counter billing into one smooth system.",
    statValue: 60,
    statSuffix: "+",
    statLabel: "Businesses powered by our websites, apps, and custom software",
    statCaption:
      "Helping retail stores, clinics, logistics, and growing brands scale faster.",
    ctaLabel: "See how we connect it all",
    ctaHref: "#contact",
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-mobile.jpg",
    imageAlt: "Connected mobile app and business software experience",
    subCards: [
      {
        id: "ov-web",
        tag: "Online Presence",
        title: "Websites & Portals",
        description:
          "Showcase your brand, take bookings, and accept online orders 24/7.",
      },
      {
        id: "ov-app",
        tag: "In Their Pocket",
        title: "iOS & Android Apps",
        description:
          "Stay close to your customers with instant notifications and loyalty tools.",
      },
      {
        id: "ov-pos",
        tag: "At Your Counter",
        title: "Windows & macOS Billing & POS",
        description:
          "Fast checkout, inventory tracking, and receipt printing that works even offline.",
      },
      {
        id: "ov-sync",
        tag: "Live Updates",
        title: "Always In Sync",
        description:
          "Update a price or product once and see it reflected everywhere automatically.",
      },
    ],
  },
  {
    id: "overview-brand",
    stepLabel: "03 / 03",
    eyebrow: "BRAND & 24×7 CARE",
    headline: "Stand-out branding, backed by 24×7 human support.",
    summary:
      "Great technology deserves visuals that stop the scroll. Our creative team designs your flyers, logos, and promo videos while our support team stays one call away.",
    statValue: 24,
    statSuffix: "×7",
    statLabel: "Friendly, direct support whenever your business needs a hand",
    statCaption:
      "No confusing ticket queues — talk straight to the people who built your product.",
    ctaLabel: "Talk to our team today",
    ctaHref: "#contact",
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-design.jpg",
    imageAlt: "Creative brand design and 24x7 customer support",
    subCards: [
      {
        id: "ov-identity",
        tag: "Brand Identity",
        title: "Memorable Visuals",
        description:
          "Logos, flyers, and social media graphics that make your brand look premium.",
      },
      {
        id: "ov-ux",
        tag: "Easy To Use",
        title: "Customer-First Design",
        description:
          "Clean, intuitive layouts that anyone can navigate without a manual.",
      },
      {
        id: "ov-video",
        tag: "Promo Videos",
        title: "Scroll-Stopping Reels",
        description:
          "Short product videos and motion ads crafted to win attention online.",
      },
      {
        id: "ov-care",
        tag: "Always Here",
        title: "24×7 Peace of Mind",
        description:
          "Fast updates, launch help, and ongoing care whenever you need us.",
      },
    ],
  },
] as const;
