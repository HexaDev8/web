export type FaqCategory = "all" | "services" | "support";

export interface FaqItem {
  readonly id: string;
  readonly category: Exclude<FaqCategory, "all">;
  readonly question: string;
  readonly answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-services",
    category: "services",
    question: "What services does HexaDev Solutions offer for my business?",
    answer:
      "We build custom business websites, iPhone and Android mobile apps, Windows and macOS shop & office software (like billing and inventory systems), and eye-catching graphic designs such as logos, flyers, and social media visuals.",
  },
  {
    id: "faq-mobile",
    category: "services",
    question: "Can you build a mobile app that works on both iPhone and Android?",
    answer:
      "Yes. We design and launch mobile apps that work smoothly on both iPhone and Android devices, complete with customer notifications, easy login, and publishing to the Apple App Store and Google Play.",
  },
  {
    id: "faq-windows",
    category: "services",
    question: "Can you create custom Windows and macOS software for my shop or office?",
    answer:
      "Yes. We build custom Windows and macOS billing, point-of-sale (POS), and stock management software tailored to your daily workflow — including receipt printing, barcode scanning, and offline reliability.",
  },
  {
    id: "faq-google",
    category: "services",
    question: "Will my website show up when customers search on Google?",
    answer:
      "Yes. Every website we build is structured so Google and modern AI search tools can easily understand your business, helping local and international customers find you faster.",
  },
  {
    id: "faq-timeline",
    category: "support",
    question: "How fast can you deliver my project and what support do I get?",
    answer:
      "You will see initial design previews within 48–72 hours, and most websites launch within 2–4 weeks. Once live, our team stays available 24×7 by phone or email for updates and support.",
  },
  {
    id: "faq-contact",
    category: "support",
    question: "How do I get started or request a quote?",
    answer:
      "You can call us anytime at +94 70 441 7871, email hexadevsolutions@gmail.com, or fill out the short form in the Contact Us section above for a free 30-minute consultation.",
  },
] as const;
