import Image from "next/image";
import Link from "next/link";
import { withBase } from "@/lib/base";

export type BlogPostCardData = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  image: string;
  excerpt?: string;
  href: string;
};

export function BlogPostCard({
  post,
  priority = false,
  className = "",
}: {
  post: BlogPostCardData;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={post.href}
      className={`group flex h-full min-w-0 flex-col ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-paper md:rounded-[20px]">
        <Image
          src={withBase(post.image)}
          alt=""
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
        />
      </div>
      <div className="flex flex-1 flex-col pt-5 md:pt-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-forest">{post.tag}</p>
        <h3 className="blog-card-title mt-2 text-ink transition-opacity group-hover:opacity-65">
          {post.title}
        </h3>
        {post.excerpt ? (
          <p className="blog-card-excerpt mt-3 line-clamp-2 text-muted">{post.excerpt}</p>
        ) : null}
        <p className="mt-auto pt-4 text-[14px] tabular-nums text-muted">{post.date}</p>
        <span className="mt-3 inline-flex text-[14px] font-semibold text-ink underline decoration-line/70 underline-offset-[3px]">
          Read post
        </span>
      </div>
    </Link>
  );
}
