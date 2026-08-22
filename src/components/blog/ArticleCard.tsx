import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/types/post";

type ArticleCardProps = {
  post: PostSummary;
};

export default function ArticleCard({
  post,
}: ArticleCardProps) {
  return (
    <article className="group h-full border-t border-ink/20 pt-4 sm:pt-5">
      <Link
        href={`/article/${post.slug}`}
        className="flex h-full flex-col"
      >
        {/* 文章縮圖 */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        {/* 文章資訊 */}
        <div className="mt-4 flex flex-1 flex-col sm:mt-5">
          <time
            dateTime={post.date}
            className="text-xs uppercase tracking-[0.18em] text-ink/50"
          >
            {post.date}
          </time>

          <h2 className="mt-3 min-h-14 line-clamp-2 text-xl font-semibold tracking-tight text-ink transition group-hover:text-accent sm:min-h-16 sm:text-2xl">
            {post.title}
          </h2>

          {post.excerpt && (
            <p className="mt-3 min-h-12 line-clamp-2 text-sm leading-6 text-ink/60 transition-colors duration-300 group-hover:text-ink/85">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-ink/15 px-3 py-1 text-xs text-ink/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
