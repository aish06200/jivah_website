"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { BrandIcon } from "@/components/BrandIcon";
import { PhilosophyJ } from "@/components/PhilosophyJ";
import { Reveal } from "@/components/Reveal";

/** 25 Dec: user - milestones, quality and timelines, not soft lines; the list, not a grid, with very little text (one line each). */
const POINTS = [
  { id: "milestones", title: "Milestones achieved", body: "Over 25 million sq ft and 10,000 families in 40 years." },
  { id: "quality", title: "Quality first", body: "Light, air and Vastu, from the first drawing." },
  { id: "timelines", title: "Delivery timelines", body: "Possession dates and progress on every project page." },
  { id: "paperwork", title: "Clear paperwork", body: "Registration numbers, sizes and prices, all published." },
] as const;

export function WhyJivahSection() {
  const scene = useRef<HTMLDivElement>(null);
  const seen = useInView(scene, { once: true, amount: 0.3 });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="why-jivah" className="relative overflow-hidden border-t border-line bg-white text-ink">
      <div className="site-pad relative z-10 grid gap-10 py-[var(--section-space)] md:gap-14 lg:grid-cols-2 lg:items-center lg:gap-14 xl:gap-20">
        <div ref={scene}>
          <PhilosophyJ seen={seen} />
        </div>

        <Reveal className="w-full">
          {/* 25 Dec: user - "Our philosophy" is the heading, the promise is its tagline; copy, button, then the points */}
          <h2 className="section-heading text-ink">Our philosophy</h2>
          <p className="mt-3 font-serif text-[22px] leading-[1.25] text-ink md:mt-4 md:text-[30px]">
            A home is a promise. We keep ours.
          </p>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.65] text-muted md:mt-5 md:text-[17px]">
            Careful design, clear dates, and paperwork you can read before you decide.
          </p>
          <Link href="/about/" className="btn mt-6 w-fit md:mt-7">
            Why Jivah <ArrowRight />
          </Link>

          <div className="mt-9 border-t border-line/70 md:mt-11">
            {POINTS.map((point, i) => {
              const isOpen = open === i;
              return (
                <div key={point.id} className="border-b border-line/70">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 py-3 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <BrandIcon name={point.id} className="size-9 md:size-10" />
                    <span className="flex-1 text-[16px] font-medium leading-[1.3] text-ink md:text-[17px]">{point.title}</span>
                    <span aria-hidden className="text-[20px] leading-none text-ink">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 380, damping: 36 }}
                        className="overflow-hidden"
                      >
                        <p className="-mt-1 pb-4 pl-13 text-[15px] leading-[1.5] text-muted md:pl-14">{point.body}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
