import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { AboutSkyline } from "@/components/AboutSkyline";
import { Reveal } from "@/components/Reveal";

/** "About Jivah Realty", right under the stats. 25 Dec: user - make the heading "very literal" (tried "About us", then back), keep the section white, no
 *  photo, and use the J, a little faded. Rejected headings: "Homes shaped by life, not square feet",
 *  "40 years on, we still build as if our own parents were moving in".
 *  Only facts already on record: no founding date or founder until the user confirms them. */
export function AboutStrip() {
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="about-strip">
      {/* 25 Dec: user - use the illustration differently and better. The text stands on the left over the low houses, the J rises on the
          right, with room to breathe above and below the drawing. Phones: the drawing sits right above the heading. */}
      <AboutSkyline className="mt-14 md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:w-full md:max-w-[1760px] md:-translate-x-1/2" />
      <div className="site-pad relative pt-11 md:pb-[calc(min(13vw,14.5rem)+6rem)] md:pt-24">
        <Reveal className="md:max-w-[56%] lg:max-w-[600px]">
          <h2 id="about-strip" className="section-heading text-ink">
            About Jivah Realty
          </h2>
          <p className="mt-4 max-w-[36ch] text-balance font-serif text-[18px] leading-[1.45] text-ink md:mt-5 md:text-[27px] md:leading-[1.35]">
            Homes in the towns where families already have their roots.
          </p>
          <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-muted md:mt-5 md:text-[17px]">
            We choose each place for what is close by: the station, the school, the market.
          </p>
          <Link href="/about/" className="btn mt-7 w-fit md:mt-8">
            Read our story <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
