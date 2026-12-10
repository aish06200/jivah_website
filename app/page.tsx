import Link from "next/link";
import { BuyerResourcesSection } from "@/components/BuyerResourcesSection";
import { GrowingSection } from "@/components/GrowingSection";
import { Hero } from "@/components/Hero";
import { HeroMetricsSection } from "@/components/HeroMetricsSection";
import { HomeProjectsCarousel } from "@/components/HomeProjectsCarousel";
import { IntentBanner } from "@/components/IntentBanner";
import { WhyJivahSection } from "@/components/WhyJivahSection";
import { projects } from "@/lib/data";

/** Homepage "Projects": the two main projects only - Manor Garden and Eco Ganga (8 Dec: user - "only show two main projects",
 *  The Signature removed; cards squarer, not tall vertical). */
const HOME_PROJECT_SLUGS = ["jivah-gardens-nagpur", "jivah-grove-nashik"] as const;

export default function Home() {
  const cards = HOME_PROJECT_SLUGS.map((slug) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) throw new Error(`Missing project: ${slug}`);
    return {
      ...project,
      image: project.cardImage ?? project.image,
      imageClass: "object-center",
      linked: true as const,
    };
  });

  return (
    <>
      <Hero />
      <HeroMetricsSection />

      <section id="projects" className="border-b border-line/60 bg-white py-16 md:py-[120px]">
        <div className="site-pad flex items-center justify-between gap-6">
          <h2 className="section-heading text-ink">Projects</h2>
          <Link href="/projects/delivered/" className="btn-pill btn-forest shrink-0 px-6 py-3 md:px-7">
            View all projects
          </Link>
        </div>

        <HomeProjectsCarousel cards={cards} />
      </section>

      <WhyJivahSection />
      <GrowingSection />
      <BuyerResourcesSection />
      <IntentBanner />
    </>
  );
}

