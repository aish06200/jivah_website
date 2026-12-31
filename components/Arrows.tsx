/** Small line arrows used in buttons and carousels. */
type Props = { className?: string };

function Arrow({ d, className = "size-4" }: Props & { d: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const ArrowUpRight = (p: Props) => <Arrow d="M4 12l8-8M5.5 4H12v6.5" {...p} />;
export const ArrowRight = (p: Props) => <Arrow d="M2.5 8h11M9.5 4l4 4-4 4" {...p} />;
export const ArrowLeft = (p: Props) => <Arrow d="M13.5 8h-11M6.5 4l-4 4 4 4" {...p} />;
export const ChevronDown = (p: Props) => <Arrow d="M4 6l4 4 4-4" {...p} />;
