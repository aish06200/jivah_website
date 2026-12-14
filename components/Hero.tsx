"use client";

/* ─────────────────────────────────────────────────────────
 * HERO CAROUSEL (8 Dec: user - "make the hero a carousel"; the sweep/zoom version was rejected - "i dont like the animation")
 *
 *    0ms   current photo fades out, next fades in (1.6s, ease-in-out) - no movement, no zoom
 *  700ms   caption for the new slide fades up
 * 6500ms   next slide; a swipe on phones jumps there with the same fade
 * ───────────────────────────────────────────────────────── */

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { withBase } from "@/lib/base";

const TIMING = {
  hold: 6500, // ms each photo stays
  fade: 1.6, // s crossfade
  settle: [0.16, 1, 0.3, 1] as const, // caption ease
};

/** 11 Dec: user - "i like the current hero compositions just use open router to make the renders real life images and not
 *  fake ones". Same framing as before, re-shot as real photographs via OpenRouter (Gemini 3 Pro Image); sources and passes in
 *  jivah:instagram/work/ai_opts/hero_real/. */
const SLIDES = [
  {
    src: "/images/hero/lawn.jpg",
    alt: "A grandmother walking with her grandsons on their bikes across the lawn at Manor Garden",
    caption: "Manor Garden · Dankuni",
    position: "object-[74%_50%] md:object-[50%_78%]",
  },
  {
    src: "/images/hero/path.jpg",
    alt: "Neighbours walking and cycling along the tree-lined path at Manor Garden",
    caption: "Manor Garden · Dankuni",
    position: "object-[30%_50%] md:object-center",
  },
  {
    src: "/images/hero/river.jpg",
    alt: "Eco Ganga at dawn, by the Hooghly in Konnagar",
    caption: "Eco Ganga · Konnagar",
    position: "object-[55%_50%] md:object-center",
  },
  {
    src: "/images/hero/dusk.jpg",
    alt: "Manor Garden's towers lit at dusk off the Durgapur Expressway",
    caption: "Manor Garden · Dankuni",
    position: "object-[40%_50%] md:object-center",
  },
] as const;

type State = { index: number; prev: number | null; dir: 1 | -1; n: number };

export function Hero() {
  const [state, setState] = useState<State>({ index: 0, prev: null, dir: 1, n: 0 });
  const reduce = useReducedMotion() ?? false;
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    // warm the cache so a wipe never reveals a half-loaded photo
    SLIDES.slice(1).forEach((s) => {
      const img = new Image();
      img.src = withBase(s.src);
    });
  }, []);

  const go = useCallback((to: number, dir?: 1 | -1) => {
    setState((s) => {
      const next = (to + SLIDES.length) % SLIDES.length;
      if (next === s.index) return s;
      return { index: next, prev: s.index, dir: dir ?? (next > s.index ? 1 : -1), n: s.n + 1 };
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
      className="relative flex min-h-[88svh] flex-col overflow-hidden bg-ink"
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
        <motion.img
          key={slide.src}
          src={withBase(slide.src)}
          alt={i === index ? slide.alt : ""}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover ${slide.position}`}
          initial={false}
          animate={{ opacity: i === index ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : TIMING.fade, ease: "easeInOut" }}
          fetchPriority={i === 0 ? "high" : "auto"}
        />
      ))}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(206.84deg, rgba(255, 255, 255, 0) 11.294%, rgba(0, 0, 0, 0.45) 80.619%)",
        }}
      />

      {/* Mobile: the headline sits mid-frame (clear of the people at the foot) - a soft band keeps it legible */}
      <div
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0,0,0,0) 32%, rgba(0,0,0,0.42) 50%, rgba(0,0,0,0.12) 66%, rgba(0,0,0,0) 76%)",
        }}
      />

      <div className="site-pad pointer-events-none relative z-10 flex min-h-[88svh] flex-col items-start justify-end pb-[35svh] pt-[61px] text-left md:pb-20 md:pt-[69px]">
        <h1 className="hero-display text-white/95">
          <span className="block">Better living</span>
          <span className="block">where you belong.</span>
        </h1>
      </div>

      {/* caption (8 Dec: progress lines removed on the user's ask; swipe still works on phones) */}
      <div className="site-pad absolute inset-x-0 bottom-6 z-10 flex items-end justify-start md:bottom-10 md:justify-end">
        <motion.p
          key={`cap-${index}-${n}`}
          initial={animate ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: animate ? 0.7 : 0, ease: TIMING.settle }}
          className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/80"
          aria-live="polite"
        >
          {SLIDES[index].caption}
        </motion.p>

      </div>
    </section>
  );
}
