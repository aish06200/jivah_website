import Link from "next/link";
import { Reveal, RevealImage } from "@/components/Reveal";

const PATHS = [
  {
    id: "home",
    eyebrow: "Home buyers",
    title: "For families",
    description: "A place to grow up, and grow old, together",
    image: "/images/intent-families.jpg",
    cta: "Schedule a visit",
    href: "/contact/?type=home-buyer&intent=home",
  },
  {
    id: "invest",
    eyebrow: "Investors",
    title: "For investors",
    description: "Homes in towns where families put down roots",
    image: "/images/hero/lawn.jpg",
    cta: "Let’s talk",
    href: "/contact/?type=home-buyer&intent=investment",
  },
] as const;

/** 25 Dec: user - "how it was designed earlier was much better, do not redesign that section, just make it a bit brighter".
 *  The layout is fixed. Brighter means: daylight photos, and shade only behind the words instead of over the whole photo. */
export function IntentBanner() {
  return (
    <section
      className="relative overflow-hidden bg-paper py-[var(--section-space)]"
      aria-labelledby="intent-heading"
    >
      <div className="site-pad">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12">
          <div>
            <p className="text-[14px] md:text-[16px] font-semibold text-forest">
              How we can help
            </p>
            <h2
              id="intent-heading"
              className="section-heading mt-3 max-w-2xl text-ink"
            >
              A home to live in, or one to invest in?
            </h2>
          </div>
          <p className="body-lede max-w-md text-[15px] md:text-[17px] text-muted lg:pb-1">
            For your family today, or for their tomorrow. Tell us what you have in mind and we will help you find it.
          </p>
        </Reveal>

        <div className="relative mt-10 overflow-hidden border border-line/70 bg-white shadow-[0_16px_56px_rgba(18,22,29,0.04)] md:mt-12">
          <div className="absolute inset-x-0 top-0 hidden h-px bg-gradient-to-r from-transparent via-forest/30 to-transparent lg:block" />

          <div className="grid lg:flex lg:min-h-0 lg:flex-row lg:aspect-[32/9]">
            {PATHS.map((path, index) => (
              <article
                key={path.id}
                className={`w-full shrink-0 lg:h-full lg:w-1/2 lg:overflow-hidden ${
                  index === 0 ? "border-b border-line lg:border-r lg:border-b-0" : ""
                }`}
              >
                <div className="group relative min-h-[300px] overflow-hidden sm:min-h-0 sm:aspect-[16/10] lg:aspect-auto lg:h-full">
                  <RevealImage src={path.image} alt="" delay={index * 0.12} className="!absolute inset-0" />
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "radial-gradient(62% 72% at 50% 50%, rgba(18,22,29,0.66) 0%, rgba(18,22,29,0.5) 45%, rgba(18,22,29,0.06) 100%)",
                    }}
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center md:p-8 lg:p-10">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#f5d4bc] uppercase">
                      {path.eyebrow}
                    </p>
                    <h3 className="card-title mt-2 text-[24px] leading-[1.12] text-white md:text-[32px] lg:text-[36px]">
                      {path.title}
                    </h3>
                    <p className="body-lede mt-2 text-[15px] text-white/85 md:mt-2.5 md:text-[19px]">
                      {path.description}
                    </p>
                    <Link href={path.href} className="btn mt-6 shrink-0 md:mt-8">
                      {path.cta}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-line bg-white text-[12px] font-semibold tracking-[0.08em] text-muted uppercase shadow-sm lg:flex">
            or
          </div>
        </div>
      </div>
    </section>
  );
}
