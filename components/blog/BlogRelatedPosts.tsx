"use client";

import { useRef } from "react";
import { BlogPostCard, type BlogPostCardData } from "@/components/blog/BlogPostCard";

export function BlogRelatedPosts({ posts }: { posts: BlogPostCardData[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.max(280, el.clientWidth * 0.9);
    el.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="more-articles-heading" className="border-t border-line/50 bg-paper/40">
      <div className="site-pad py-14 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 id="more-articles-heading" className="section-heading blog-index-kicker">
            More articles
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll("prev")}
              aria-label="Previous articles"
              className="flex size-10 items-center justify-center rounded-full border border-line/80 bg-white text-ink transition-colors hover:bg-white/80"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M10 3L5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("next")}
              aria-label="Next articles"
              className="flex size-10 items-center justify-center rounded-full border border-line/80 bg-white text-ink transition-colors hover:bg-white/80"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-2 md:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {posts.map((post) => (
            <div
              key={post.slug}
              className="w-[min(88vw,320px)] shrink-0 snap-start sm:w-[min(40vw,360px)] lg:w-[min(28vw,380px)]"
            >
              <BlogPostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
