import { ScrollProgressBar } from "@/app/components/components/motion/ScrollProgressBar";
import { HeroSection } from "@/app/components/sections/HeroSection";
import { ServiceSection } from "@/app/components/sections/services/ServiceSection";
import { TechStackSection } from "@/app/components/sections/techstack/TechStackSection";
import { OverviewSection } from "@/app/components/sections/overview/OverviewSection";
import { CustomerStoriesSection } from "@/app/components/sections/customers/CustomerStoriesSection";
import { HowWeWorkSection } from "@/app/components/sections/process/HowWeWorkSection";
import { ContactUsSection } from "@/app/components/sections/contact/ContactUsSection";
import { FaqSection } from "@/app/components/sections/faq/FaqSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#132227] text-[#132227]">
      <ScrollProgressBar />
      <HeroSection />
      <ServiceSection />
      <TechStackSection />
      <OverviewSection />
      <CustomerStoriesSection />
      <HowWeWorkSection />
      <FaqSection />
      <ContactUsSection />
    </main>
  );
}
