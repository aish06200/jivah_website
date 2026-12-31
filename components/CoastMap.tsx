"use client";

import { COAST_STATES } from "@/lib/eastCoast";
import { withBase } from "@/lib/base";

export type MapState = keyof typeof COAST_STATES;

/**
 * 25 Dec: user liked the three-state map and asked for it "more premium, more hyperreal". Same map, size and buildings, now a real-looking
 * porcelain model with brass streets. coast.webp is the whole map; coast-<state>.webp is that state's land in terracotta glaze, laid on
 * top when it is chosen. Pictures: jivah:instagram/work/ai_opts/real_map (gen.py, refine.py, cut.py).
 */
const PLACES: { id: MapState; name: string; x: number; y: number }[] = [
  { id: "kolkata", name: "West Bengal", x: 654, y: 300 },
  { id: "odisha", name: "Odisha", x: 474, y: 556 },
  { id: "andhra", name: "Andhra Pradesh", x: 174, y: 836 },
];
const FRAME = { x: -370, y: -20, width: 1100, height: 1100 };

export function CoastMap({ state, seen, onPick }: { state: MapState; seen: boolean; onPick: (id: MapState) => void }) {
  return (
    <svg viewBox="-370 0 1310 1080" data-seen={seen} className="coast-map block h-[220px] w-auto max-w-full overflow-visible sm:h-[260px] md:h-[300px] lg:h-[340px]" role="group" aria-label="Map of West Bengal, Odisha and Andhra Pradesh">
      <image href={withBase("/images/maps/coast.webp")} {...FRAME} className="coast-base" aria-hidden />
      {PLACES.map(({ id }) => (
        <image key={id} href={withBase(`/images/maps/coast-${id}.webp`)} {...FRAME} className="coast-lit" data-on={state === id} aria-hidden />
      ))}
      {PLACES.map(({ id, name, x, y }, i) => (
        <g
          key={id}
          role="button"
          tabIndex={0}
          aria-label={name}
          aria-pressed={state === id}
          className="coast-state"
          style={{ "--i": i } as React.CSSProperties}
          onClick={() => onPick(id)}
          onKeyDown={(e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            e.preventDefault();
            onPick(id);
          }}
        >
          <path d={COAST_STATES[id]} fill="transparent" />
          <text x={x} y={y}>{name}</text>
        </g>
      ))}
    </svg>
  );
}
