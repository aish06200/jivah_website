"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { CoastMap } from "@/components/CoastMap";
import { RevealImage } from "@/components/Reveal";

type StateId = "kolkata" | "odisha" | "andhra";

const TIMING = {
  heading: 0.12,
  typesStart: 0.9,
  typeStagger: 0.08,
  typeDuration: 0.55,
  divider: 0.28,
};

const EASE = [0.22, 1, 0.36, 1] as const;

// 25 Dec: user - "actual images". Mixed-use is Jivah's own Downtown Enclave in Tamluk (a stock photo was turned down); the other two
// are real photographs of other places, never captioned as Jivah projects. Pexels: residential 41688553, plotted 32170343 (sources in jivah:instagram/work/ai_opts/types_px_dec25).
const TYPES = [
  {
    id: "mixed-use",
    name: "Mixed-use",
    body: "Apartments with shops at street level, so daily errands are a short walk.",
    image: "/images/types/mixed-use.jpg",
    alt: "Downtown Enclave in Tamluk in the evening, homes above a busy row of shops",
  },
  {
    id: "residential",
    name: "Residential",
    body: "Apartments around gardens and open space, with room for children to play.",
    image: "/images/types/residential.jpg",
    alt: "Apartment towers around a pool and palm garden",
  },
  {
    id: "plotted",
    name: "Plotted",
    body: "Plots for families who want to build a home of their own.",
    image: "/images/types/plotted.jpg",
    alt: "Houses on green plots along quiet internal roads, from the air",
  },
] as const;

const PIN_LABELS: Record<StateId, string> = {
  kolkata: "West Bengal",
  odisha: "Odisha",
  andhra: "Andhra Pradesh",
};

const STATE_BLURBS: Record<StateId, string> = {
  kolkata: "Behala, Dankuni, Konnagar and Tamluk, home to our four projects.",
  odisha: "Coastal towns and inland hubs across Odisha.",
  andhra: "Growing corridors along Andhra’s east coast.",
};

const COAST_IDS: StateId[] = ["kolkata", "odisha", "andhra"];

export function GrowingSection() {
  const [activeId, setActiveId] = useState<StateId>("kolkata");
  const sectionRef = useRef<HTMLElement>(null);
  const inSection = useInView(sectionRef, { once: true, margin: "-12% 0px" });
  const reduceMotion = useReducedMotion();

  return (
    <section id="locations" ref={sectionRef} className="bg-[#f5f4f0] text-ink">
      <div className="site-pad py-[var(--section-space)]">
        <div className="flex flex-col gap-y-10 lg:gap-y-12">
          <div className="flex flex-col gap-y-8 lg:flex-row lg:items-center lg:justify-between lg:gap-x-8">
            <motion.div
              className="flex min-w-0 flex-col gap-y-5"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={inSection ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ delay: TIMING.heading, duration: 0.6, ease: EASE }}
            >
              <div>
                <h2 className="section-heading text-ink">
                  Homes, shops and plots along the east coast
                </h2>
              </div>

              <div className="relative max-md:min-h-[3.1em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeId}
                    className="text-[15px] leading-[1.55] text-muted md:text-[17px]"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.32, ease: EASE }}
                  >
                    {STATE_BLURBS[activeId]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="East coast states">
                {COAST_IDS.map((id) => {
                  const active = activeId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveId(id)}
                      className={` px-4 py-2 text-[14px] font-medium tracking-[-0.01em] transition ${
                        active
                          ? "bg-forest text-white shadow-sm"
                          : "bg-white text-ink ring-1 ring-line/80 hover:ring-forest/30"
                      }`}
                    >
                      {PIN_LABELS[id]}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* no taller than the old map (25 Dec: user) */}
            <div className="flex justify-center lg:shrink-0 lg:justify-end">
              <CoastMap state={activeId} seen={inSection} onPick={setActiveId} />
            </div>
          </div>

          <div className="w-full pt-2 md:pt-4">
            <motion.div
              className="mb-6 h-px origin-left bg-line md:mb-8"
              initial={reduceMotion ? false : { scaleX: 0 }}
              animate={inSection ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ delay: TIMING.divider, duration: 0.75, ease: EASE }}
              aria-hidden
            />
            <div className="grid gap-6 sm:grid-cols-3 sm:gap-8 md:gap-10 lg:gap-12">
              {TYPES.map((type, i) => (
                <motion.div
                  key={type.id}
                  className="group min-w-0"
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  animate={inSection ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                  transition={{
                    delay: TIMING.typesStart + i * TIMING.typeStagger,
                    duration: TIMING.typeDuration,
                    ease: EASE,
                  }}
                >
                  <RevealImage src={type.image} alt={type.alt} delay={i * 0.12} className="aspect-[4/3] bg-line" />
                  <h3 className="mt-5 text-[26px] leading-none text-ink md:text-[32px]">{type.name}</h3>
                  <p className="mt-2 text-[15px] md:text-[16px] leading-[26px] text-muted">{type.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
