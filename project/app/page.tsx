import { HeroSection } from "@/app/components/sections/HeroSection";
import { ServiceSection } from "@/app/components/sections/services/ServiceSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#132227] text-[#132227]">
      <HeroSection />
      <ServiceSection />
    </main>
  );
}
