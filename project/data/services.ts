export interface ServiceMetric {
  readonly label: string;
  readonly value: string;
}

export interface ServiceItem {
  readonly id: string;
  readonly tabLabel: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly primaryCta: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly floatingMetrics: readonly [ServiceMetric, ServiceMetric];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "web-development",
    tabLabel: "Websites",
    eyebrow: "CUSTOM WEBSITE DESIGN & DEVELOPMENT",
    headline: "A modern website built to turn visitors into customers.",
    summary:
      "We design and build beautifully crafted websites that reflect your brand, build trust, and feel effortless to explore. Every detail is thoughtfully designed to create a seamless experience across phones, tablets, and computers.",
    deliverables: [
      "Highly Customizable to Match Your Brand",
      "Designed for Higher Google Search Visibility",
      "Optimized for AI-Powered Search & Recommendations",
      "Beautiful, Seamless Experience on Every Device",
    ],
    primaryCta: "Start Your Website",
    imageSrc: "/images/service-web.jpg",
    imageAlt: "Modern business website and online storefront displayed on a laptop",
    floatingMetrics: [
      { label: "Custom Design", value: "100% Unique" },
      { label: "Team onboarding", value: "Within 48 Hrs" },
    ],
  },
  {
    id: "mobile-apps",
    tabLabel: "Mobile Apps",
    eyebrow: "IPHONE & ANDROID MOBILE APPS",
    headline: "Put your business right in your customers’ pockets.",
    summary:
      "Launch a smooth, easy-to-use mobile app for both iPhone and Android. Keep customers coming back with instant alerts, quick bookings, and a reliable experience even on slow connections.",
    deliverables: [
      "Works on Both iPhone & Android Phones",
      "Instant Notifications & Live Order Updates",
      "Smooth Experience Even With Weak Internet",
      "Full Publishing to App Store & Google Play",
    ],
    primaryCta: "Plan Your Mobile App",
    imageSrc: "/images/service-mobile.jpg",
    imageAlt: "Person holding a smartphone showing a clean mobile application",
    floatingMetrics: [
      { label: "Client App Rating", value: "4.9 ★ Avg" },
      { label: "Smooth Experience", value: "60 FPS" },
    ],
  },
  {
    id: "windows-apps",
    tabLabel: "Windows Software",
    eyebrow: "CUSTOM WINDOWS DESKTOP SOFTWARE",
    headline: "Daily billing, stock, and office work made effortless.",
    summary:
      "Save hours every day with custom Windows software built for shops, clinics, and offices. Print receipts in seconds, scan barcodes, track stock accurately, and keep working even if the internet drops.",
    deliverables: [
      "Custom Software for Windows 10 & 11 PCs",
      "Fast Billing, Receipt Printing & Stock Control",
      "Keeps Working Offline & Syncs Automatically",
      "Simple One-Click Setup & Ongoing Support",
    ],
    primaryCta: "Get Windows Software",
    imageSrc: "/images/service-windows.jpg",
    imageAlt: "Modern reception desk running Windows billing and inventory software",
    floatingMetrics: [
      { label: "Billing Speed", value: "3× Faster" },
      { label: "Offline Ready", value: "100% Reliable" },
    ],
  },
  {
    id: "graphic-design",
    tabLabel: "Graphic & Brand Design",
    eyebrow: "LOGO, BRANDING & MARKETING DESIGN",
    headline: "Visuals that make people remember and trust your brand.",
    summary:
      "Stand out from competitors with a complete, professional look—from memorable logos and product packaging to eye-catching flyers and social media posts that attract real attention.",
    deliverables: [
      "Custom Logo & Complete Brand Style Guide",
      "App & Website Screen Designs Before Coding",
      "Print Flyers, Banners & Product Packaging",
      "Ready-to-Post Social Media Design Kits",
    ],
    primaryCta: "Upgrade Your Brand",
    imageSrc: "/images/service-design.jpg",
    imageAlt: "Creative studio desk with brand logo concepts, color swatches, and flyers",
    floatingMetrics: [
      { label: "First Concepts", value: "48–72 Hrs" },
      { label: "Original Craft", value: "100% Unique" },
    ],
  },
  {
    id: "video-editing",
    tabLabel: "Video & Motion",
    eyebrow: "PROMO VIDEOS & SOCIAL REELS",
    headline: "Stories and product videos that stop people from scrolling.",
    summary:
      "Turn raw clips or product ideas into crisp, engaging promotional videos, animated explainers, and short reels for Instagram, TikTok, and YouTube that clearly show what your business offers.",
    deliverables: [
      "Product Launch & Business Promo Videos",
      "Clean Animated Titles & Easy Explainers",
      "Engaging Reels, Shorts & Ad Videos",
      "Balanced Sound, Music & Rich Color Polish",
    ],
    primaryCta: "Create Your Video",
    imageSrc: "/images/service-video.jpg",
    imageAlt: "Video editing studio setup with timeline monitors and cinema camera",
    floatingMetrics: [
      { label: "Video Quality", value: "Crystal 4K" },
      { label: "Delivery Speed", value: "Fast Turnaround" },
    ],
  },
] as const;
