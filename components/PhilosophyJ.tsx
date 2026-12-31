"use client";

/* ─────────────────────────────────────────────────────────
 * THE J CUT-OUT (Our philosophy)
 * 25 Dec: user - "keep the old J, with just the J cut out and a picture peeking through". This is that version; don't replace it.
 *
 *      0ms   the J fills with the picture from the ground up, short tower first
 *   5000ms   the picture fades to the next one, opacity only; it holds while the pointer is on it
 *
 * Tried after it and turned down: tiles, a framed photo, a terracotta model, 10,000 windows, stone towers with a door.
 * The photos are cropped to the J (1536 x 1992): manor-garden/front, hero/rain-evening, hero/signature-sunset.
 * ───────────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { withBase } from "@/lib/base";

const PHOTOS = [
  { src: "/images/philosophy/manor-garden.jpg", alt: "Manor Garden behind a row of palms in the evening sun" },
  { src: "/images/philosophy/evening.jpg", alt: "Manor Garden after the rain, lights on at dusk" },
  { src: "/images/philosophy/signature.jpg", alt: "The Signature in Behala at sunset" },
] as const;

const J_MOTION = {
  rise: 1.3, // s per tower
  tallDelay: 0.18, // s after the short tower
  ease: [0.16, 1, 0.3, 1] as const,
  every: 5000, // ms per photo
  fade: 1.8, // s crossfade
};

const mask = `url(${withBase("/images/figma/why-jivah-j-mask.svg")}) center / 100% 100% no-repeat`;

export function PhilosophyJ({ seen }: { seen: boolean }) {
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!seen || paused || reduce) return;
    const id = window.setTimeout(() => setIndex((n) => (n + 1) % PHOTOS.length), J_MOTION.every);
    return () => window.clearTimeout(id);
  }, [seen, paused, reduce, index]);

  return (
    <figure
      className="relative mx-auto w-full max-w-[280px] md:max-w-[340px] lg:max-w-[460px]"
      style={{ aspectRatio: 1536 / 1992 }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0" style={{ WebkitMask: mask, mask }}>
        {PHOTOS.map((photo, i) => (
          <motion.img
            key={photo.src}
            src={withBase(photo.src)}
            alt={i === index ? photo.alt : ""}
            aria-hidden={i !== index}
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: J_MOTION.fade, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        ))}
        {/* white covers that lift off each tower, so the J fills from the ground up */}
        {(["left-0", "right-0"] as const).map((side, i) => (
          <motion.span
            key={side}
            aria-hidden
            className={`absolute -top-px bottom-0 w-1/2 origin-top bg-white motion-reduce:hidden ${side}`}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: seen ? 0 : 1 }}
            transition={{ duration: J_MOTION.rise, delay: i * J_MOTION.tallDelay, ease: J_MOTION.ease }}
          />
        ))}
      </div>
    </figure>
  );
}
