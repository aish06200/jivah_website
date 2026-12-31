export type BrandIconName = "years" | "area" | "families" | "partners" | "milestones" | "quality" | "timelines" | "paperwork";

/** One icon family for the stats and Our philosophy. Solid shapes only, no strokes (25 Dec: user - "not line art, rather filled").
 *  32 grid, every icon starts at y 3; details are cut out of the shape, `soft` is a lighter second tone. Square corners, like the buttons. */
const ICONS: Record<BrandIconName, { solid: string; soft?: string }> = {
  // a medal
  years: {
    solid: "M16 3a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM16 7l1.65 3.73 4.06.42-3.04 2.72.86 3.98L16 15.8l-3.53 2.05.86-3.98-3.04-2.72 4.06-.42Z",
    soft: "M8.7 21.3 7 30l9-4 9 4-1.7-8.7A11.8 11.8 0 0 1 16 24a11.8 11.8 0 0 1-7.3-2.7Z",
  },
  // the J's two towers, with windows
  area: {
    solid: "M16.5 3 28 13.5V29H16.5V3ZM19.5 14v2.4h2V14Zm4 0v2.4h2V14Zm-4 5v2.4h2V19Zm4 0v2.4h2V19Zm-4 5v2.4h2V24Zm4 0v2.4h2V24Z",
    soft: "M4 20.5 14.5 11v18H4v-8.5Z",
  },
  // a home with a heart in it
  families: {
    solid: "M16 3 30 15h-3.5v14h-21V15H2L16 3ZM16 25c3.8-2.6 5.7-4.7 5.7-7.2a3.05 3.05 0 0 0-5.7-1.6 3.05 3.05 0 0 0-5.7 1.6c0 2.5 1.9 4.6 5.7 7.2Z",
  },
  // two pieces that fit together
  partners: {
    solid: "M3 3h12v8.5a4 4 0 1 1 0 7V27H3V3Z",
    soft: "M16.6 3H29v24H16.6v-6.6a5.4 5.4 0 1 0 0-10.8V3Z",
  },
  // a flag on the podium
  milestones: {
    solid: "M14.5 3h2.6v1H28l-3 4 3 4H17.1v6H21.5v11h-11V18h4V3Z",
    soft: "M2.5 23H9v6H2.5v-6ZM23 21h6.5v8H23v-8Z",
  },
  // a shield with a tick
  quality: {
    solid: "M16 6.8l8 2.8v6c0 4.9-3.2 8.2-8 9.9-4.8-1.7-8-5-8-9.9v-6l8-2.8ZM11 16.1l4 4 6.1-6.3-1.4-1.4-4.7 4.9-2.6-2.6L11 16.1Z",
    soft: "M16 3l11.5 4v8.5c0 6.8-4.7 11.3-11.5 13.5-6.8-2.2-11.5-6.7-11.5-13.5V7L16 3ZM16 6.8l8 2.8v6c0 4.9-3.2 8.2-8 9.9-4.8-1.7-8-5-8-9.9v-6l8-2.8Z",
  },
  // a calendar with a tick
  timelines: {
    solid: "M4 14h24v15H4V14ZM9.3 21.3l5.3 5.3 8.2-8.4-1.9-1.9-6.3 6.5-3.4-3.4-1.9 1.9Z",
    soft: "M4 6h4.5V3h3v3h9V3h3v3H28v6.5H4V6Z",
  },
  // printed pages
  paperwork: {
    solid: "M9 3h10.5v7H28v15.5H9V3ZM12.5 13.5v2.2h12v-2.2ZM12.5 18.5v2.2h8v-2.2Z",
    soft: "M4 8h3.5v19H23v2H4V8ZM21 3l7 5.5h-7V3Z",
  },
};

export function BrandIcon({ name, className = "size-7" }: { name: BrandIconName; className?: string }) {
  const { solid, soft } = ICONS[name];
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={`shrink-0 text-forest ${className}`} aria-hidden>
      {soft ? <path d={soft} fillOpacity="0.45" fillRule="evenodd" /> : null}
      <path d={solid} fillRule="evenodd" />
    </svg>
  );
}
