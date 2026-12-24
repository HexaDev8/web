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
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-web.jpg",
    imageAlt: "Modern business website and online storefront displayed on a laptop",
    floatingMetrics: [
      { label: "Custom Design", value: "100% Unique" },
      { label: "Work Starts", value: "Within 48 Hrs" },
    ],
  },
  {
    id: "mobile-apps",
    tabLabel: "Mobile Apps",
    eyebrow: "IPHONE & ANDROID MOBILE APPS",
    headline: "Put your business right in your customers’ pockets.",
    summary:
      "We create beautifully designed mobile apps that feel simple, smooth, and effortless to use. From the first tap to everyday interactions, every detail brings your brand closer to your customers.",
    deliverables: [
      "Available for iPhone & Android",
      "Custom Designed for Your Business",
      "Simple and Intuitive to Use",
      "Smooth and Fast Performance",
    ],
    primaryCta: "Plan Your Mobile App",
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-mobile.jpg",
    imageAlt: "Person holding a smartphone showing a clean mobile application",
    floatingMetrics: [
      { label: "Device Support", value: "iOS & Android" },
      { label: "Custom Design", value: "100% Tailored" },
    ],
  },
  {
    id: "desktop-apps",
    tabLabel: "Desktop Software",
    eyebrow: "CUSTOM DESKTOP SOFTWARE",
    headline: "Daily billing, stock, and office work made effortless.",
    summary:
      "We build custom desktop software for Windows and Mac that makes daily tasks simpler. From managing records to tracking inventory, every tool is designed around the way your business works.",
    deliverables: [
      "Custom Software for Windows & Mac",
      "Simple Billing, Inventory & Reporting",
      "Easy-to-Use, Business-Friendly Interfaces",
      "Offline Access When Needed",
    ],
    primaryCta: "Get Desktop Software",
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-windows.jpg",
    imageAlt: "Modern reception desk running Windows billing and inventory software",
    floatingMetrics: [
      { label: "TASK AUTOMATION", value: "Less Effort" },
      { label: "CONNECTIVITY", value: "Online / Offline" },
    ],
  },
  {
    id: "graphic-design",
    tabLabel: "Graphic & Brand Design",
    eyebrow: "LOGO, BRANDING & MARKETING DESIGN",
    headline: "Visuals that make people remember and trust your brand.",
    summary:
      "We create distinctive logos, striking graphics, and cohesive brand experiences that capture your personality and make your business instantly recognizable.",
    deliverables: [
      "Custom Logos & Brand Identity",
      "App & Website Screen Designs Before Coding (UI Designing)",
      "Flyers, Banners & Packaging Designs",
      "Ready-to-Post Social Media Design Kits",
    ],
    primaryCta: "Upgrade Your Brand",
    imageSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/service-design.jpg",
    imageAlt: "Creative studio desk with brand logo concepts, color swatches, and flyers",
    floatingMetrics: [
      { label: "First Concepts", value: "48–72 Hrs" },
      { label: "Original Craft", value: "100% Unique" },
    ],
  },
] as const;
