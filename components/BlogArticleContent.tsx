import Image from "next/image";
import Link from "next/link";
import { BlogArticleMeta } from "@/components/blog/BlogArticleMeta";
import { BlogRelatedPosts } from "@/components/blog/BlogRelatedPosts";
import { withBase } from "@/lib/base";
import { getBlogListingPosts } from "@/lib/blog";
import type { BlogArticle, BlogArticleBlock } from "@/lib/types";

function ArticleBlock({ block }: { block: BlogArticleBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="blog-section-title">{block.title}</h2>;
    case "paragraph":
      return <p>{block.text}</p>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return <p className="font-medium text-ink">{block.text}</p>;
    case "split":
      return (
        <div className="blog-split">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      );
    default:
      return null;
  }
}

type Props = {
  article: BlogArticle;
};

const TEXT_ONLY_BLOCKS = new Set(["heading", "paragraph", "list", "callout", "split"]);

export function BlogArticleContent({ article }: Props) {
  const related = getBlogListingPosts()
    .filter((post) => post.slug !== article.slug)
    .slice(0, 8);

  return (
    <article className="bg-white pb-0">
      <div className="site-pad pt-8 md:pt-12 lg:pt-14">
        <Link
          href="/blog/"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>←</span>
          Back to blog
        </Link>

        <header className="mx-auto mt-8 max-w-[820px] md:mt-10">
          <h1 className="page-title blog-article-title text-ink">{article.title}</h1>
          <BlogArticleMeta
            author={article.author}
            tag={article.tag}
            date={article.date}
            readTime={article.readTime}
          />
        </header>
      </div>

      <figure className="site-pad mt-8 md:mt-10">
        <div className="relative mx-auto aspect-[16/10] max-w-[1120px] overflow-hidden rounded-[20px] bg-paper md:rounded-[28px]">
          <Image
            src={withBase(article.image)}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1120px) 1120px, 100vw"
            priority
          />
        </div>
      </figure>

      <div className="site-pad pt-10 md:pt-14 lg:pt-16">
        <div className="blog-prose mx-auto max-w-[680px]">
          {article.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {article.sections
            .filter((block) => TEXT_ONLY_BLOCKS.has(block.type))
            .map((block, index) => (
              <ArticleBlock key={`${block.type}-${index}`} block={block} />
            ))}

          <aside className="article-cta-banner mt-16 flex flex-col items-center md:mt-20">
            <h2 className="section-heading text-center text-white">
              Talk to our team, today.
            </h2>
            <p className="mt-4 max-w-md text-center text-[16px] leading-[1.65] text-white/78 md:text-[17px]">
              Questions after reading? We walk buyers through RERA, loans and site visits — at your pace.
            </p>
            <Link
              href="/contact/?type=home-buyer"
              className="btn-pill btn-white mt-8 inline-flex px-8 py-3.5 text-[15px] font-semibold"
            >
              Schedule a visit
            </Link>
          </aside>
        </div>
      </div>

      <BlogRelatedPosts posts={related} />
    </article>
  );
}
