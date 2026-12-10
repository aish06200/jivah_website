import { BlogFeaturedCarousel } from "@/components/blog/BlogFeaturedCarousel";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { getBlogListingPosts } from "@/lib/blog";

export function BlogListingPage() {
  const posts = getBlogListingPosts();
  const featured = posts.slice(0, 4);
  const latestGrid = posts.slice(4);

  return (
    <div className="bg-white pb-20 md:pb-28">
      <header className="site-pad border-b border-line/50 py-14 text-center md:py-20">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">Resources</p>
        <h1 className="page-title blog-index-title mx-auto mt-4 max-w-3xl text-ink">
          Real estate insights
        </h1>
        <p className="blog-index-dek mx-auto mt-5 max-w-2xl text-muted">
          Guides for first-time buyers and families in emerging cities — RERA, mixed-use, planning early
          and choosing a home that works for the years ahead.
        </p>
      </header>

      <BlogFeaturedCarousel posts={featured} />

      {latestGrid.length > 0 ? (
        <section aria-labelledby="all-posts-heading" className="site-pad py-14 md:py-20">
          <h2 id="all-posts-heading" className="section-heading blog-index-kicker">
            Latest posts
          </h2>
          <ul className="mt-10 grid list-none gap-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:mt-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
            {latestGrid.map((post) => (
              <li key={post.slug} className="min-h-0">
                <BlogPostCard post={post} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="site-pad py-14 md:py-20">
          <h2 className="section-heading blog-index-kicker">All posts</h2>
          <ul className="mt-10 grid list-none gap-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:mt-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
            {posts.map((post, index) => (
              <li key={post.slug} className="min-h-0">
                <BlogPostCard post={post} priority={index < 3} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
