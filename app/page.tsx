import { AboutStrip } from "@/components/AboutStrip";
import { BuyerResourcesSection } from "@/components/BuyerResourcesSection";
import { GrowingSection } from "@/components/GrowingSection";
import { Hero } from "@/components/Hero";
import { HeroMetricsSection } from "@/components/HeroMetricsSection";
import { IntentBanner } from "@/components/IntentBanner";
import { LifeAtJivah } from "@/components/LifeAtJivah";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { WhyJivahSection } from "@/components/WhyJivahSection";

export default function Home() {
  return (
    <>
      {/* The first screen: hero + stats always fill the viewport exactly (25 Dec: user). On phones it stops at the Enquire bar.
          Only windows too short for the words (landscape phones) scroll. */}
      <div className="flex h-[calc(100svh-var(--enquire-bar))] min-h-[520px] flex-col md:min-h-[540px]">
        <Hero />
        <HeroMetricsSection />
      </div>
      <AboutStrip />
      <ProjectsShowcase />
      <WhyJivahSection />
      <GrowingSection />
      <LifeAtJivah />
      <BuyerResourcesSection />
      <IntentBanner />
    </>
  );
}
