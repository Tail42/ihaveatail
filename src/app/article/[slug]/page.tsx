import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

type ArticlePostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "找不到文章",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,

    alternates: {
      canonical: `/article/${post.slug}`,
    },

    openGraph: {
      type: "article",
      locale: "zh_TW",
      siteName: "I have a Tail",
      url: `/article/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function ArticlePostPage({
  params,
}: ArticlePostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="flex-1 py-8 sm:py-12 md:py-20">
      <Container>
        <article>
          <header className="mx-auto max-w-4xl">
            <Link
              href="/article"
              className="group inline-flex items-center gap-2 text-sm text-ink/60 transition-colors hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-1"
              >
                ←
              </span>
              返回文章列表
            </Link>

            <div className="mt-7 border-t border-ink/20 pt-6 sm:mt-10 sm:pt-8">
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
                Article
              </p>

              <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:mt-5 sm:text-5xl md:text-6xl">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="mt-5 max-w-3xl leading-7 text-ink/65 sm:mt-6 sm:text-lg sm:leading-8 md:text-l">
                  {post.excerpt}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink/55 sm:mt-8">
                <time dateTime={post.date}>{post.date}</time>

                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-ink/15 px-3 py-1 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </header>



          <div
            className="article-content mx-auto mt-10 max-w-3xl sm:mt-12 md:mt-16"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <footer className="mx-auto mt-12 max-w-3xl border-t border-ink/20 pt-6 sm:mt-16 sm:pt-8">
            <Link
              href="/article"
              className="group inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-accent"
            >
              <span
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-1"
              >
                ←
              </span>
              返回上一頁
            </Link>
          </footer>
        </article>
      </Container>
    </main>
  );
}
