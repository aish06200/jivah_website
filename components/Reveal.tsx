"use client";

/* ─────────────────────────────────────────────────────────
 * SITE MOTION (25 Dec: user - "there is a lot of staticness... the stats numbers sort of roll... micro animation here and there")
 *
 *   loader ends   headline lines rise into place, stat digits roll up to their number
 *   on scroll     photos uncover from the bottom up and settle (0.9s); text rises 22px (0.7s); neighbours follow 90ms apart
 *   on hover      photos ease in 3%, button arrows step forward (globals.css)
 *
 * Everything plays once, waits for the loader, and is off for visitors who ask for reduced motion.
 * ───────────────────────────────────────────────────────── */

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { withBase } from "@/lib/base";

const EASE = [0.16, 1, 0.3, 1] as const;
const READY_EVENT = "jivah:ready";
let ready = false;

/** Called by the loader as it starts to fade, so first-fold motion isn't spent behind it. */
export function markSiteReady() {
  if (ready) return;
  ready = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

export function useSiteReady() {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener(READY_EVENT, notify);
      return () => window.removeEventListener(READY_EVENT, notify);
    },
    () => ready,
    () => false,
  );
}

function usePlay(margin: `${number}% 0px` = "-8% 0px") {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin });
  const siteReady = useSiteReady();
  const reduce = useReducedMotion() ?? false;
  return { ref, play: (inView && siteReady) || reduce, reduce };
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, play, reduce } = usePlay();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 22 }}
      animate={play ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A photo that uncovers from the bottom up as it scrolls into view. Give the wrapper its size through `className`;
 *  inside a `group`, it also eases in slightly on hover. */
export function RevealImage({
  src,
  alt,
  className = "",
  imageClass = "object-center",
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClass?: string;
  delay?: number;
}) {
  const { ref, play, reduce } = usePlay();
  const transition = { duration: reduce ? 0 : 0.95, delay: reduce ? 0 : delay, ease: EASE };
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={play ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={transition}
      >
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={play ? { scale: 1 } : undefined} transition={{ ...transition, duration: reduce ? 0 : 1.3 }}>
          <img
            src={withBase(src)}
            loading="lazy"
            alt={alt}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03] ${imageClass}`}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Headline lines that rise from behind their own baseline once the loader is done. */
export function RisingLines({ lines }: { lines: string[] }) {
  const siteReady = useSiteReady();
  const reduce = useReducedMotion() ?? false;
  return lines.map((line, i) => (
    <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={siteReady || reduce ? { y: "0%" } : undefined}
        transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.25 + i * 0.12, ease: EASE }}
      >
        {line}
      </motion.span>
    </span>
  ));
}

const DIGIT = 1.1; // em, height of one digit row

/** A number whose digits roll up to their value, left to right. Decorative: pair it with real text for screen readers. */
export function RollingNumber({ value, className = "" }: { value: string; className?: string }) {
  const { ref, play, reduce } = usePlay("0% 0px");
  const chars = [...value];
  return (
    <div ref={ref} className={`inline-flex tabular-nums ${className}`} style={{ lineHeight: `${DIGIT}em` }} aria-hidden>
      {chars.map((char, i) => {
        if (!/\d/.test(char)) return <span key={i}>{char}</span>;
        const steps = 10 + Number(char); // one full turn, then on to the digit
        return (
          <span key={i} className="block overflow-hidden" style={{ height: `${DIGIT}em`, paddingInline: "0.07em", marginInline: "-0.07em" }}>
            <motion.span
              className="block"
              initial={{ y: "0em" }}
              animate={play ? { y: `${-steps * DIGIT}em` } : undefined}
              transition={{ duration: reduce ? 0 : 1.5 + i * 0.12, ease: EASE }}
            >
              {Array.from({ length: steps + 1 }, (_, n) => (
                <span key={n} className="block" style={{ height: `${DIGIT}em` }}>
                  {n % 10}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}
