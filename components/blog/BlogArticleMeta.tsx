import Link from "next/link";

export function BlogArticleMeta({
  author,
  tag,
  date,
  readTime,
}: {
  author: string;
  tag: string;
  date: string;
  readTime?: string;
}) {
  return (
    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 text-left sm:grid-cols-3 md:mt-8 md:gap-x-10">
      <div>
        <dt className="text-[13px] font-medium text-muted">Author</dt>
        <dd className="mt-1 text-[15px] font-medium text-ink">{author}</dd>
      </div>
      <div>
        <dt className="text-[13px] font-medium text-muted">Category</dt>
        <dd className="mt-1">
          <Link
            href="/blog/"
            className="text-[15px] font-medium text-ink underline decoration-line/80 underline-offset-[3px] transition-opacity hover:opacity-65"
          >
            {tag}
          </Link>
        </dd>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <dt className="text-[13px] font-medium text-muted">Date</dt>
        <dd className="mt-1 text-[15px] font-medium text-ink tabular-nums">
          {date}
          {readTime ? <span className="font-normal text-muted"> · {readTime}</span> : null}
        </dd>
      </div>
    </dl>
  );
}
