import Image from "next/image";
import type { ReactNode } from "react";
import { AboutIntroSection } from "@/components/AboutIntroSection";
import { AboutStoryCarousel } from "@/components/AboutStoryCarousel";
import { PartnerWithUsForm } from "@/components/PartnerWithUsForm";
import { IconFeatureSection, type IconFeatureItem } from "@/components/IconFeatureSection";
import { withBase } from "@/lib/base";
import { leaders, values } from "@/lib/data";

const brandPillarIcons = [
  "/images/figma/investment/icon-area.svg",
  "/images/figma/investment/icon-smart.svg",
  "/images/figma/investment/icon-bed.svg",
  "/images/figma/investment/icon-energy.svg",
  "/images/figma/investment/icon-pool.svg",
  "/images/figma/investment/icon-garage.svg",
] as const;

const brandPillarItems: IconFeatureItem[] = values.slice(0, 6).map((value, index) => ({
  title: value.title,
  body: value.body,
  iconSrc: brandPillarIcons[index],
}));

function SectionKicker({
  icon,
  children,
  light = false,
}: {
  icon: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${light ? "text-white" : "text-forest"}`}>
      <Image
        src={withBase(icon)}
        alt=""
        width={20}
        height={20}
        className={`size-5 shrink-0 ${light ? "brightness-0 invert" : ""}`}
      />
      <p className="text-[16px] font-semibold tracking-[-0.01em]">{children}</p>
    </div>
  );
}

export function AboutPageContent() {
  return (
    <div className="bg-white">
      <section className="relative h-[min(480px,55vh)] min-h-[240px] w-full overflow-hidden">
        <Image
          src={withBase("/images/figma/about/hero.jpg")}
          alt="Jivah Realty gated entrance with brand signage at golden hour"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </section>

      <AboutIntroSection />

      <AboutStoryCarousel />

      <IconFeatureSection
        kicker="Our commitments"
        title="The Jivah Promise"
        description="The same calls on every site — from masterplan to handover."
        items={brandPillarItems}
        columns={3}
        cardLayout="stacked"
        contentClassName="pb-10 md:px-10"
        titleClassName="section-heading text-[#172023]"
      />

      <section className="bg-[#f7f3ec] py-20 text-ink md:py-28 lg:py-[112px]">
        <div className="site-pad">
          <div className="mx-auto max-w-[1400px]">
            {leaders.slice(0, 1).map((person) => (
              <div
                key={person.name}
                className="grid items-center gap-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-14 lg:gap-24"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-white ring-1 ring-line/60 md:max-h-[620px]">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover object-[58%_30%]"
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                </div>

                <figure>
                  <SectionKicker icon="/images/figma/about/section-icon.svg">Leadership</SectionKicker>
                  <svg className="mt-8 h-8 w-9 text-forest md:h-10 md:w-11" viewBox="0 0 32 28" fill="currentColor" aria-hidden>
                    <path d="M0 14.5C0 6.5 5.8 0 14 0v6.5C9.2 6.5 6 10.2 6 14.5H14v13.5H0V14.5Zm18 0C18 6.5 23.8 0 32 0v6.5c-4.8 0-8 3.7-8 8H32v13.5H18V14.5Z" />
                  </svg>
                  <blockquote className="mt-6 font-display text-[26px] font-light leading-[1.28] tracking-[-0.02em] text-ink md:text-[30px] lg:text-[36px]">
                    {person.quote}
                  </blockquote>
                  <figcaption className="mt-10 border-t border-ink/12 pt-6">
                    <p className="card-heading text-ink">{person.name}</p>
                    <p className="mt-1 text-[16px] leading-[1.4] tracking-[-0.01em] text-muted">{person.role}, Jivah Realty</p>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="site-pad">
          <div className="mx-auto max-w-[720px]">
            <PartnerWithUsForm />
          </div>
        </div>
      </section>
    </div>
  );
}
