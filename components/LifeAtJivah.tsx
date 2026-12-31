import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { Reveal, RevealImage } from "@/components/Reveal";

/** Life at Jivah: everyday life inside the projects, one wide photo and four smaller ones with captions.
 *  25 Dec: the user asked for this first design back ("much better") after trying opening strips, time-of-day tabs and a
 *  philosophy collage. The heading is literal by request. */
const MOMENTS = [
  { src: "/images/projects/manor-garden/cycling.jpg", alt: "Two children cycling beside their grandmother", title: "Slow evenings, small adventures", place: "Manor Garden", className: "lg:col-span-2 lg:row-span-2", ratio: "aspect-[4/3] lg:aspect-auto lg:h-full" },
  { src: "/images/projects/the-signature/roof-lawn.jpg", alt: "Neighbours on the roof lawn under string lights", title: "Time together under an open sky", place: "The Signature", ratio: "aspect-[4/3]" },
  { src: "/images/projects/downtown-enclave/lawn-life.jpg", alt: "Four women making badi together on the grass", title: "Neighbours who become family", place: "Downtown Enclave", ratio: "aspect-[4/3]" },
  { src: "/images/projects/manor-garden/life-jog.jpg", alt: "Residents walking and cycling along a tree-lined path", title: "A green walk to begin the day", place: "Manor Garden", ratio: "aspect-[4/3]" },
  { src: "/images/projects/the-signature/life-pool.jpg", alt: "The rooftop swimming pool", title: "A quiet hour for yourself", place: "The Signature", ratio: "aspect-[4/3]" },
] as const;

export function LifeAtJivah() {
  return (
    <section id="life" className="scroll-mt-16 bg-white py-[var(--section-space)]" aria-labelledby="life-heading">
      <div className="site-pad">
        <Reveal className="grid gap-4 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-20">
          <div>
            <h2 id="life-heading" className="section-heading text-ink">
              Life at Jivah
            </h2>
          </div>
          <p className="max-w-[56ch] text-[15px] leading-[1.6] text-muted md:text-[18px] md:leading-[1.65]">
            The first ride without support wheels. A long talk on the lawn. A slow walk once dinner is done. We plan the gardens and
            terraces with as much care as the homes, because so much of family life happens there.
          </p>
        </Reveal>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-12 md:gap-x-5 md:gap-y-8 lg:grid-cols-4">
          {MOMENTS.map((m, i) => (
            <li key={m.src} className={`group flex flex-col ${i === 0 ? "col-span-2" : ""} ${"className" in m ? m.className : ""}`}>
              <RevealImage src={m.src} alt={m.alt} delay={i * 0.09} className={`flex-1 bg-paper ${m.ratio}`} />
              <p className="mt-3 font-serif text-[17px] leading-tight text-ink md:text-[22px]">{m.title}</p>
              <p className="mt-1 text-[13px] text-muted md:text-[15px]">{m.place}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 md:mt-10">
          <Link href="/life/" className="btn">
            See life at Jivah <ArrowRight />
          </Link>
          <p className="text-[13px] text-muted md:text-[14px]">Some pictures are artist’s impressions.</p>
        </div>
      </div>
    </section>
  );
}
