"use client";

import { useRef } from "react";
import { BlogPostCard, type BlogPostCardData } from "@/components/blog/BlogPostCard";

function CarouselArrow({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous articles" : "Next articles"}
      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line/80 text-ink transition-colors hover:bg-paper"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d={direction === "prev" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export function BlogFeaturedCarousel({ posts }: { posts: BlogPostCardData[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.max(280, el.clientWidth * 0.85);
    el.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  if (posts.length === 0) return null;

  return (
    <section aria-label="Featured articles" className="border-b border-line/50">
      <div className="site-pad py-12 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-heading blog-index-kicker">Featured</h2>
          <div className="hidden gap-2 sm:flex">
            <CarouselArrow direction="prev" onClick={() => scroll("prev")} />
            <CarouselArrow direction="next" onClick={() => scroll("next")} />
          </div>
        </div>

        <div
          ref={trackRef}
          className="blog-featured-track mt-8 flex gap-6 overflow-x-auto pb-2 md:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {posts.map((post, index) => (
            <div
              key={post.slug}
              className="w-[min(88vw,340px)] shrink-0 snap-start sm:w-[min(42vw,380px)] lg:w-[min(32vw,420px)]"
            >
              <BlogPostCard post={post} priority={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
