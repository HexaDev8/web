import { ScrollProgressBar } from "@/app/components/components/motion/ScrollProgressBar";
import { HeroSection } from "@/app/components/sections/HeroSection";
import { ServiceSection } from "@/app/components/sections/services/ServiceSection";
import { TechStackSection } from "@/app/components/sections/techstack/TechStackSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#132227] text-[#132227]">
      <ScrollProgressBar />
      <HeroSection />
      <ServiceSection />
      <TechStackSection />
    </main>
  );
}
