import { ForkSteps } from "@/components/sections/ForkSteps";
import { Hero } from "@/components/sections/Hero";
import { LicenseSection } from "@/components/sections/LicenseSection";
import { PartsShelf } from "@/components/sections/PartsShelf";
import { ThreeApps } from "@/components/sections/ThreeApps";
import { WhyOpen } from "@/components/sections/WhyOpen";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyOpen />
      <PartsShelf />
      <ThreeApps />
      <ForkSteps />
      <LicenseSection />
    </>
  );
}
