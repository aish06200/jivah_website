"use client";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD
 *
 *    0ms   accordion row clicked — plus → minus
 *   40ms   answer opens, height 0 → auto
 *
 * ───────────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { withBase } from "@/lib/base";

const PANEL = {
  spring: { type: "spring" as const, stiffness: 380, damping: 36 },
};

/** Vector mask (7 Dec): the old PNG had hard 1-bit edges that looked jagged when scaled. */
const J_MASK = "/images/figma/why-jivah-j-mask.svg";
/** Brand twin-bar mark — same proportions as the mask (1536 × 1992). */
const J_MASK_ASPECT = 1536 / 1992;

const maskStyle = {
  WebkitMaskImage: `url(${withBase(J_MASK)})`,
  maskImage: `url(${withBase(J_MASK)})`,
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
  WebkitMaskMode: "alpha",
  maskMode: "alpha",
} as const;

/** J photo grid (8 Dec: user - "inside the logo J, make it like a grid with the pictures peeping through"; a faces version
 *  was tried and undone). Five photos laid on the J's two bars with thin white gutters. */
/** Mask 0 0 1536 1992: right bar x 917-1524 (59.7%-100%), left bar x 0-618 (0-40.2%) from y 738 (37%). */
const TILES = [
  { left: "59.7%", top: "0%", width: "40.3%", height: "33.6%" },
  { left: "59.7%", top: "34.4%", width: "40.3%", height: "32.4%" },
  { left: "59.7%", top: "67.6%", width: "40.3%", height: "32.4%" },
  { left: "0%", top: "36%", width: "40.2%", height: "30.8%" },
  { left: "0%", top: "67.6%", width: "40.2%", height: "32.4%" },
] as const;

/** Shuffle (9 Dec: user - "can this be on a shuffle too"): one tile at a time quietly crossfades to a photo not on screen.
 *  Opacity only - no zoom or movement (the earlier swap with a push-in was rejected). */
const SHUFFLE = {
  every: 3200, // ms between swaps
  fade: 1.4, // s crossfade
};

const PHOTOS = [
  { src: "/images/why-jivah-family.jpg", alt: "A grandfather laughing with two grandchildren at home" },
  { src: "/images/projects/manor-garden/cycling.jpg", alt: "Children cycling with their grandmother at Manor Garden" },
  { src: "/images/projects/downtown-enclave/lamps.jpg", alt: "A family lighting diyas together" },
  { src: "/images/why-jivah-courtyard.jpg", alt: "Families and elders in a Jivah courtyard" },
  { src: "/images/projects/downtown-enclave/lawn-life.jpg", alt: "Neighbours making badi together on the lawn" },
  { src: "/images/projects/eco-ganga/river-view.jpg", alt: "A quiet room opening onto the river at Eco Ganga" },
  { src: "/images/why-jivah-street.jpg", alt: "Families on a street with shops downstairs" },
  { src: "/images/projects/the-signature/roof-lawn.jpg", alt: "An evening on the roof lawn at The Signature" },
  { src: "/images/projects/manor-garden/life-play.jpg", alt: "The children's play garden at Manor Garden" },
  { src: "/images/projects/eco-ganga/life-evening.jpg", alt: "Eco Ganga lit up in the evening" },
] as const;

/** Tiles in the order they change - scattered, so it never reads as a top-to-bottom sweep. */
const SWAP_ORDER = [2, 3, 0, 4, 1] as const;

const POINTS = [
  {
    id: "place",
    title: "Rooted in place",
    body: "Every city and neighbourhood has its own character, routines and aspirations. We seek to understand that context and create developments that belong there—not repeat the same formula everywhere.",
    icon: PlaceIcon,
  },
  {
    id: "life",
    title: "Designed around real life",
    body: "Good design should make everyday life work better. We consider how people move through a space, use it throughout the day and adapt it as their needs change.",
    icon: FamilyIcon,
  },
  {
    id: "connection",
    title: "Space for connection",
    body: "Buildings do not create community on their own. But thoughtful common areas, open spaces and active environments can make it easier for people to meet, interact and feel part of a place.",
    icon: PeopleIcon,
  },
] as const;

export function WhyJivahSection() {
  const [open, setOpen] = useState<string | null>("place");

  return (
    <section id="why-jivah" className="relative overflow-hidden bg-white text-ink">
      <div className="site-pad relative z-10 grid gap-10 pt-16 pb-28 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-[94px] lg:pb-[160px] xl:gap-20">
        <WhyPhotoCarousel />

        <div className="flex w-full max-w-[600px] flex-col md:max-w-none lg:max-w-[640px]">
          <p className="text-[14px] font-medium uppercase tracking-[0.14em] text-ink">
            Our philosophy
          </p>
          <h2 className="section-heading mt-4 text-ink">
            <Link href="/why-jivah" className="transition-opacity hover:opacity-50">
              Better living where you belong
            </Link>
          </h2>
          <p className="mt-6 text-[18px] leading-[26px] text-muted md:text-[19px] md:leading-[28px]">
            Better living where you belong is not one project format or a fixed list of amenities. It shapes
            how we choose locations, plan spaces and consider the people and neighbourhoods around them.
          </p>

          <div className="mt-10 border-t border-line/70">
          {POINTS.map((point) => {
            const Icon = point.icon;
            const isOpen = open === point.id;
            return (
              <div key={point.id} className="border-b border-line/70">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 py-5 text-left md:gap-5"
                  onClick={() => setOpen(isOpen ? null : point.id)}
                >
                  <PointIconBadge>
                    <Icon />
                  </PointIconBadge>
                  <span className="flex-1 text-[16px] font-medium leading-[22px] text-ink md:text-[18px] md:leading-[26px]">
                    {point.title}
                  </span>
                  <span aria-hidden className="text-[22px] leading-none text-ink">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={PANEL.spring}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-16 text-[16px] leading-[24px] text-muted md:pl-[68px]">
                        {point.body}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
          </div>

        </div>
      </div>
    </section>
  );
}

function WhyPhotoCarousel() {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState<number[]>(() => TILES.map((_, t) => t)); // photo index per tile
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => {
      setShown((cur) => {
        const tile = SWAP_ORDER[step % SWAP_ORDER.length];
        const inUse = new Set(cur);
        let pick = (Math.max(...cur) + 1) % PHOTOS.length;
        while (inUse.has(pick)) pick = (pick + 1) % PHOTOS.length;
        return cur.map((v, i) => (i === tile ? pick : v));
      });
      setStep((n) => n + 1);
    }, SHUFFLE.every);
    return () => window.clearTimeout(id);
  }, [paused, reduce, step]);

  return (
    <div className="relative mx-auto w-full sm:max-w-[260px] md:max-w-[320px] lg:ml-12 lg:mr-auto lg:max-w-[min(100%,440px)] xl:ml-16">
      <figure
        className="relative w-full drop-shadow-[0_24px_60px_rgba(18,22,29,0.1)]"
        style={{ aspectRatio: J_MASK_ASPECT }}
        aria-label="Life in Jivah neighbourhoods"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="absolute inset-0" style={maskStyle}>
          {TILES.map((tile, t) => (
            <div key={t} className="absolute overflow-hidden bg-forest-muted" style={tile}>
              {PHOTOS.map((photo, p) => (
                <motion.img
                  key={photo.src}
                  src={withBase(photo.src)}
                  alt={shown[t] === p ? photo.alt : ""}
                  aria-hidden={shown[t] !== p}
                  initial={false}
                  animate={{ opacity: shown[t] === p ? 1 : 0 }}
                  transition={{ duration: SHUFFLE.fade, ease: "easeInOut" }}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              ))}
            </div>
          ))}
        </div>
      </figure>
    </div>
  );
}

function PointIconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-forest text-white shadow-[0_10px_24px_-16px_rgba(214,112,62,0.55)]">
      {children}
    </span>
  );
}

function PlaceIcon() {
  return (
    <svg className="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg className="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3 2 12h3v9h6v-6h2v6h6v-9h3L12 3Z" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg className="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z" />
    </svg>
  );
}
