"use client";

/* ─────────────────────────────────────────────────────────
 * LOADER (25 Dec: user - "a bit like Brigade's... a bit unique", keep it white with a soft orange logo; it must resize on phones)
 * Brigade pulses its full logo on white. Ours builds the logo as a building, then fades.
 *
 *     0ms   faint outline of the mark; the two towers rise out of the ground, the tall one 120ms behind
 *   300ms   windows light up floor by floor
 *   950ms   windows close, so the building becomes the logo mark; it settles left while JIVAH REALTY uncovers beside it
 *  1400ms   the finished logo rests a moment, then fades out with the white (25 Dec: user - no move up to the header, "it can
 *           just fade out"; earlier versions flew it into the nav)
 *
 * The build is plain CSS (globals.css, .loader-*), so it starts on first paint; JS only does the fade at the end.
 * ───────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from "react";
import { markSiteReady } from "@/components/Reveal";
import { withBase } from "@/lib/base";

const HOLD = 350; // ms the finished logo rests
const FADE = 500; // ms
const LONGEST = 5000; // never keep a visitor longer than this

const SHORT_TOWER = "0.5,97 41,51 41,132 0.5,132";
const TALL_TOWER = "62,0 103,45 103,132 62,132";
/** [x, y] of each window, ground floor first */
const SHORT_WINDOWS = [[8, 114], [24, 114], [8, 98], [24, 98], [24, 82]] as const;
const TALL_WINDOWS = [[70, 114], [86, 114], [70, 98], [86, 98], [70, 82], [86, 82], [70, 66], [86, 66], [70, 50], [86, 50], [70, 34]] as const;

function Tower({ points, windows, className = "" }: { points: string; windows: readonly (readonly [number, number])[]; className?: string }) {
  return (
    <g className={`loader-tower ${className}`}>
      <polygon points={points} fill="#d6703e" />
      {windows.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" fill="#fff" className="loader-window" style={{ "--on": `${300 + ((114 - y) / 16) * 95 + (x % 4) * 20}ms` } as React.CSSProperties} />
      ))}
    </g>
  );
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let done = false;
    const timers: number[] = [];
    document.body.style.overflow = "hidden";

    const finish = () => {
      if (done) return;
      done = true;
      document.body.style.overflow = "";
      markSiteReady();
      setVisible(false);
    };

    const leave = () => {
      const el = screen.current;
      if (done || !el) return;
      document.body.style.overflow = "";
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: "ease-in-out", fill: "forwards" });
      timers.push(window.setTimeout(markSiteReady, FADE / 3));
      timers.push(window.setTimeout(finish, FADE));
    };

    const build = screen.current?.getAnimations({ subtree: true }).map((a) => a.finished) ?? [];
    Promise.allSettled(build).then(() => {
      if (!done) timers.push(window.setTimeout(leave, HOLD));
    });
    timers.push(window.setTimeout(finish, LONGEST));

    return () => {
      done = true;
      timers.forEach(window.clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;
  return (
    <div ref={screen} className="fixed inset-0 z-[80] flex items-center justify-center bg-white" aria-hidden>
      <div className="loader-logo relative">
        <svg viewBox="0 0 585 186" className="absolute inset-0 h-full w-full overflow-visible">
          <clipPath id="loader-ground">
            <rect x="-2" y="-2" width="110" height="134" />
          </clipPath>
          <g fill="#d6703e" opacity="0.12">
            <polygon points={SHORT_TOWER} />
            <polygon points={TALL_TOWER} />
          </g>
          <g clipPath="url(#loader-ground)">
            <Tower points={SHORT_TOWER} windows={SHORT_WINDOWS} />
            <Tower points={TALL_TOWER} windows={TALL_WINDOWS} className="loader-tower-tall" />
          </g>
        </svg>
        <img src={withBase("/images/figma/logo-nav-lockup.png")} alt="" width={585} height={186} fetchPriority="high" className="loader-word absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}
