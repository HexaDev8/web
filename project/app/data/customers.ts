export interface CustomerStory {
  readonly id: string;
  readonly company: string;
  readonly logoSrc: string;
  readonly websiteUrl: string;
  readonly websiteLabel: string;
  readonly industry: string;
  readonly headline: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly impactMetric: string;
  readonly aboutClient: string;
  readonly productsUsed: readonly string[];
}

export const CUSTOMER_STORIES: readonly CustomerStory[] = [
  {
    id: "sun-ai-lanka",
    company: "Sun-Ai Lanka",
    logoSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/customers/sunailanka-logo.png",
    websiteUrl: "https://sunailanka.com",
    websiteLabel: "sunailanka.com",
    industry: "AI Solutions & Digital Innovation",
    headline:
      "Sun-Ai Lanka launches a high-speed digital platform that turns visitors into qualified client inquiries",
    quote:
      "HexaDev transformed our vision into a fast, modern website that clearly communicates our value to customers. Their creative design sense and 24×7 support made the entire launch effortless.",
    author: "Sun-Ai Lanka Team",
    role: "Leadership",
    impactMetric: "Fast Global Launch",
    aboutClient:
      "Innovative technology & AI-driven solutions provider serving businesses with modern digital capabilities.",
    productsUsed: ["Web Development", "UI/UX & Brand Design", "24×7 Support"],
  },
  {
    id: "ontime-pvt-ltd",
    company: "OnTime Pvt Ltd",
    logoSrc:
      "https://lpgw3uokfbbcdjaa.public.blob.vercel-storage.com/images/customers/ontime-logo.png",
    websiteUrl: "https://www.ontimemaintenance.uk",
    websiteLabel: "ontimemaintenance.uk",
    industry: "UK Property & Facility Maintenance",
    headline:
      "OnTime Pvt Ltd streamlines UK service bookings with a mobile-ready web presence built for trust",
    quote:
      "Our customers in the UK need to find us fast and book maintenance services without friction. HexaDev delivered a clean, reliable website on schedule and is always there whenever we need updates.",
    author: "OnTime Pvt Ltd",
    role: "Operations & Management",
    impactMetric: "24×7 Booking Ready",
    aboutClient:
      "UK-based property maintenance and repair specialists delivering dependable residential and commercial services.",
    productsUsed: ["Web Designing", "Mobile-First UX", "SEO Optimization"],
  },
] as const;
