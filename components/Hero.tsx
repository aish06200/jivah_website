"use client";

/* ─────────────────────────────────────────────────────────
 * HERO CAROUSEL (8 Dec: user - "make the hero a carousel"; the sweep/zoom version was rejected - "i dont like the animation")
 *
 *    0ms   current photo fades out, next fades in (1.6s, ease-in-out) - no movement, no zoom
 *  700ms   caption for the new slide fades up
 * 6500ms   next slide (six photos; only the current and next one are downloaded); a swipe on phones jumps there with the same fade
 * ───────────────────────────────────────────────────────── */

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/Arrows";
import { Reveal, RisingLines } from "@/components/Reveal";
import { withBase } from "@/lib/base";

const TIMING = {
  hold: 6500, // ms each photo stays
  fade: 1.6, // s crossfade
  settle: [0.16, 1, 0.3, 1] as const, // caption ease
};

/** 25 Dec: the user chose these from a numbered board (website_plan/hero_options.html). Approved: 1 garden-morning, 2 pool-deck,
 *  3 aerial-evening, 5 rain-evening, 7 signature-sunset, 8 across-green; 9 was swapped for building-view ("I would like a building
 *  view"). Turned down: 4 riverside. No people in any of them. Don't add or swap slides without showing them first.
 *  pool-deck is Pexels 17175418, another place, so it never carries a project name.
 *  Sources: jivah:instagram/work/ai_opts/hero_dec25, hero_px_dec25, hero_nopeople, hero_building */
type Slide = { src: string; /** separate tall crop for phones */ tall?: string; alt: string; caption?: string; note: string; position: string };
const IMPRESSION = "Artist’s impression";
const REPRESENTATIVE = "Representative image";

const SLIDES: Slide[] = [
  { src: "/images/hero/garden-morning.jpg", tall: "/images/hero/garden-morning-tall.jpg", alt: "All five buildings of Manor Garden across the lawn in the morning", caption: "Manor Garden · Dankuni", note: IMPRESSION, position: "object-center" },
  { src: "/images/hero/pool-deck.jpg", alt: "Apartment towers around a timber pool deck with planting", note: REPRESENTATIVE, position: "object-[62%_50%] md:object-center" },
  { src: "/images/hero/building-view.jpg", alt: "The front of Manor Garden across the lawn, palms at its foot, in morning light", caption: "Manor Garden · Dankuni", note: IMPRESSION, position: "object-[45%_50%] md:object-[50%_40%]" },
  { src: "/images/hero/signature-sunset.jpg", alt: "The Signature in Behala at sunset, lights on in the homes", caption: "The Signature · Behala", note: IMPRESSION, position: "object-[35%_0%] md:object-top" },
  { src: "/images/hero/across-green.jpg", alt: "Manor Garden seen across the green, palms either side", caption: "Manor Garden · Dankuni", note: IMPRESSION, position: "object-[68%_50%] md:object-[50%_60%]" },
  { src: "/images/hero/aerial-evening.jpg", alt: "Manor Garden from the air in evening light, beside the Durgapur Expressway", caption: "Manor Garden · Dankuni", note: IMPRESSION, position: "object-[78%_50%] md:object-center" },
  { src: "/images/hero/rain-evening.jpg", alt: "Manor Garden after the rain, windows lit at dusk", caption: "Manor Garden · Dankuni", note: IMPRESSION, position: "object-[73%_50%] md:object-center" },
];

type State = { index: number; prev: number | null; dir: 1 | -1; n: number; /** photos allowed to load: shown so far, plus the next */ seen: number[] };

export function Hero() {
  const [state, setState] = useState<State>({ index: 0, prev: null, dir: 1, n: 0, seen: [0, 1] });
  const reduce = useReducedMotion() ?? false;
  const touchX = useRef<number | null>(null);

  const go = useCallback((to: number, dir?: 1 | -1) => {
    setState((s) => {
      const next = (to + SLIDES.length) % SLIDES.length;
      if (next === s.index) return s;
      return { index: next, prev: s.index, dir: dir ?? (next > s.index ? 1 : -1), n: s.n + 1, seen: [...new Set([...s.seen, next, (next + 1) % SLIDES.length])] };
    });
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => go(state.index + 1, 1), TIMING.hold);
    return () => window.clearTimeout(id);
  }, [state.index, state.n, reduce, go]);

  const { index, n } = state;
  const animate = n > 0 && !reduce;

  return (
    <section
      className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-ink"
      aria-roledescription="carousel"
      aria-label="Life in Jivah neighbourhoods"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      }}
    >
      {/* calm crossfade - photos stay still, only the opacity changes (8 Dec: user didn't like the sweep/zoom) */}
      {SLIDES.map((slide, i) => (
        <motion.picture
          key={slide.src}
          aria-hidden={i !== index}
          className="absolute inset-x-0 top-0 block h-[76%] w-full md:h-full"
          initial={false}
          animate={{ opacity: i === index ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : TIMING.fade, ease: "easeInOut" }}
        >
          {slide.tall && state.seen.includes(i) ? <source media="(max-width: 767px)" srcSet={withBase(slide.tall)} /> : null}
          <img
            src={state.seen.includes(i) ? withBase(slide.src) : undefined}
            alt={i === index ? slide.alt : ""}
            className={`h-full w-full object-cover ${slide.position}`}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        </motion.picture>
      ))}

      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          backgroundImage:
            // 25 Dec: user - the shade made the photos dull. No veil over the photo now: a wide, faint shade with no visible edge and a
            // little at the foot for the caption; .hero-words carries the rest of the contrast in its text shadow
            "radial-gradient(75% 75% at 50% 50%, rgba(10,12,10,0.24) 0%, rgba(10,12,10,0.17) 40%, rgba(10,12,10,0.06) 75%, rgba(10,12,10,0) 100%), linear-gradient(180deg, rgba(0,0,0,0) 78%, rgba(0,0,0,0.34) 100%)",
        }}
      />

      {/* Phones (25 Dec: user - headline left-aligned, low on the screen): the photo fills the top and fades into ink, so the
          words sit under the people in it, not over them */}
      <div
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          backgroundImage:
            // measured from the foot, so the words sit on dark at every phone height
            "linear-gradient(0deg, rgb(18,22,29) 150px, rgba(18,22,29,0.72) 215px, rgba(18,22,29,0.5) 270px, rgba(18,22,29,0) 400px)",
        }}
      />

      {/* 25 Dec: user - headline, line and button in the exact centre of the photo you can see (77px is under the header, 64px under the stats card). Height comes from the first-screen wrapper in app/page.tsx. */}
      <div className="hero-words site-pad pointer-events-none relative z-10 flex flex-1 flex-col items-start justify-end pb-8 pt-[61px] text-left md:items-center md:justify-center md:text-center md:pb-16 md:pt-[77px]">
        <h1 className="hero-display text-white">
          {/* two lines on phones, one line from tablets up */}
          <span className="md:hidden">
            <RisingLines lines={["Better living,", "where you belong."]} />
          </span>
          <span className="hidden md:block">
            <RisingLines lines={["Better living, where you belong."]} />
          </span>
        </h1>
        <Reveal delay={0.45} className="mt-2.5 md:mt-1.5">
          <p className="max-w-[36ch] text-[15px] leading-[1.5] text-white/90 md:max-w-none md:text-[20px] md:text-white">
            New homes in the town you grew up in, near the people you grew up with.
          </p>
        </Reveal>
        <Reveal delay={0.6} className="pointer-events-auto mt-5 md:mt-[46px]">
          <Link href="/#projects" className="btn btn-ghost">
            Explore projects <ArrowRight />
          </Link>
        </Reveal>
      </div>

      {/* tablets and up only (25 Dec: user - on phones "we can just see this auto load"): caption and arrows, placed as in the user's 25 Dec mockup (8 Dec: progress lines removed; swipe still works on phones) */}
      <div className="site-pad absolute inset-x-0 bottom-4 z-10 flex items-center max-md:hidden justify-between gap-6 md:bottom-24 md:justify-end">
        <motion.p
          key={`cap-${index}-${n}`}
          initial={animate ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: animate ? 0.7 : 0, ease: TIMING.settle }}
          className="text-[14px] font-medium text-white md:text-[17px]"
          aria-live="polite"
        >
          {SLIDES[index].caption}
          <span className="block text-[13px] font-normal text-white/80">{SLIDES[index].note}</span>
        </motion.p>
        <div className="flex">
          <button type="button" aria-label="Previous photo" onClick={() => go(index - 1, -1)} className="flex size-11 items-center justify-center text-white transition-opacity hover:opacity-70">
            <ArrowLeft className="size-6" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => go(index + 1, 1)} className="flex size-11 items-center justify-center text-white transition-opacity hover:opacity-70">
            <ArrowRight className="size-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
