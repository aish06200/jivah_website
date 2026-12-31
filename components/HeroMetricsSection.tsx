import { BrandIcon, type BrandIconName } from "@/components/BrandIcon";
import { RollingNumber } from "@/components/Reveal";
import { heroMetrics } from "@/lib/data";

const ICONS: BrandIconName[] = ["years", "area", "families", "partners"];
const label = (text: string) => text.replace("sq ft", "sq\u00a0ft");

/** Stats, the foot of the first screen (app/page.tsx sizes hero + stats to the viewport).
 *  Phones: a ribbon that moves along on its own (25 Dec: user - "like a ribbon as we had earlier").
 *  Tablet and up: one white card across the foot of the hero photo, which leaves 64px for the overlap (Hero.tsx).
 *  Icon and number both start at the top (items-start): the top of the shape meets the top of the figure.
 *  25 Dec, rejected by the user: line-art icons, a thin strip on desktop, figures under top rules, one giant 40+. White background and rolling
 *  numbers stay. The visible figures are decorative for screen readers; the sr-only list carries the real text. */
export function HeroMetricsSection() {
  return (
    <section aria-label="Company metrics" className="relative z-10 shrink-0 bg-white md:pb-8">
      {/* two identical groups, so the -50% loop joins without a jump */}
      <div className="stats-ribbon overflow-hidden border-b border-line/60 py-4 md:hidden" aria-hidden>
        <div className="stats-ribbon-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {heroMetrics.map((stat, i) => (
                <div key={stat.label} className="flex shrink-0 items-start gap-3 border-r border-line px-5">
                  <BrandIcon name={ICONS[i]} className="size-8" />
                  <div>
                    <div className="flex items-start font-serif text-ink">
                      <RollingNumber value={stat.value} className="text-[24px] tracking-[-0.015em]" />
                      <span className="ml-0.5 mt-[0.15em] text-[15px] leading-none text-forest">{stat.suffix}</span>
                    </div>
                    <p className="whitespace-nowrap text-[13px] leading-[1.3] text-muted">{label(stat.label)}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="site-pad hidden md:block" aria-hidden>
        <div className="relative -mt-16 grid grid-cols-2 border-t-2 border-forest bg-white shadow-[0_18px_50px_-18px_rgba(18,22,29,0.22)] xl:grid-cols-[1fr_1fr_1fr_1.25fr]">
          {heroMetrics.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex items-start gap-4 border-line px-6 py-5 xl:py-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "max-xl:border-t" : ""} ${i === 2 ? "xl:border-l" : ""}`}
            >
              <BrandIcon name={ICONS[i]} className="size-10" />
              <div className="min-w-0">
                <div className="flex items-start font-serif text-ink">
                  <RollingNumber value={stat.value} className="text-[34px] tracking-[-0.015em] xl:text-[38px]" />
                  <span className="ml-0.5 mt-[0.15em] text-[21px] leading-none text-forest">{stat.suffix}</span>
                </div>
                <p className="text-[15px] leading-[1.3] text-muted xl:whitespace-nowrap">{label(stat.label)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <dl className="sr-only">
        {heroMetrics.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              {stat.value}
              {stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
