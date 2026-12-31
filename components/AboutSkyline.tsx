"use client";

/* ─────────────────────────────────────────────────────────
 * KOLKATA SKYLINE WITH THE J AS ITS TWO TOWERS (About Jivah Realty)
 * 25 Dec: user - "change the way this is being used, the illustration needs to be done better". The small drawn J became a wide tonal
 * drawing along the foot of the section: Howrah Bridge, old houses, palms, and the J rising on the right.
 *
 *      0ms   the city fades in
 *    500ms   the short tower rises from behind its garden wall
 *    750ms   the tall tower follows
 *   3000ms   a few of its windows warm up and dim, slowly
 *
 * Plays once, when scrolled into view (.about-sky in globals.css). Reduced motion: finished and still.
 * Layers are cut from one drawing by jivah:instagram/work/ai_opts/about_skyline/layers.py.
 * ───────────────────────────────────────────────────────── */

import { useRef } from "react";
import { useInView } from "motion/react";
import { withBase } from "@/lib/base";

const ART = { w: 3168, h: 990, wall: 949 };
const x = (n: number) => `${(n / ART.w) * 100}%`;
const y = (n: number, of: number = ART.wall) => `${(n / of) * 100}%`;

const TOWERS = [
  { src: "tower-short", left: 1993, top: 180, w: 204, h: 769, delay: 500 },
  { src: "tower-tall", left: 2282, top: 62, w: 205, h: 887, delay: 750 },
] as const;

/** Windows that light up: [left, top, width, height], in the drawing's own pixels */
const WINDOWS = [
  [2034, 496, 38, 41],
  [2034, 658, 38, 41],
  [2034, 820, 38, 41],
  [2409, 334, 37, 41],
  [2409, 496, 37, 41],
  [2409, 712, 37, 41],
  [2409, 874, 37, 41],
] as const;

export function AboutSkyline({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} data-play={seen} aria-hidden className={`about-sky pointer-events-none overflow-hidden ${className}`}>
      {/* phones look closer, at the J and the houses beside it */}
      <div className="relative -ml-[100%] w-[215%] md:ml-0 md:w-full" style={{ aspectRatio: `${ART.w} / ${ART.h}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBase("/images/about/city.webp")} alt="" width={2400} height={750} className="about-sky-city absolute inset-0 h-full w-full max-w-none" />
        <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: y(ART.wall, ART.h) }}>
          {TOWERS.map((tower) => (
            <div key={tower.src} className="about-sky-tower absolute" style={{ left: x(tower.left), top: y(tower.top), width: x(tower.w), height: y(tower.h), transitionDelay: `${tower.delay}ms` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(`/images/about/${tower.src}.webp`)} alt="" width={tower.w} height={tower.h} className="h-full w-full max-w-none" />
            </div>
          ))}
          {WINDOWS.map(([left, top, w, h], i) => (
            <span key={`${left}-${top}`} className="about-sky-window absolute" style={{ left: x(left), top: y(top), width: x(w), height: y(h), animationDelay: `${3 + ((i * 17) % 40) / 5}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
