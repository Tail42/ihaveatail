import type { Metadata } from "next";
import ArticleCard from "@/components/blog/ArticleCard";
import Container from "@/components/Container";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Articles",
  description: "Tail 的開發紀錄、研究心得與生活思考。",
};

export default function ArticlePage() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 py-12 sm:py-16 md:py-24">
      <Container>
        <header className="max-w-3xl border-t border-ink/20 pt-6 sm:pt-8">
          <p className="text-xs uppercase tracking-widest text-ink/50 sm:text-sm">
            Writing
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:mt-4 sm:text-5xl md:text-6xl">
            Articles
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-ink/60 sm:mt-5 sm:text-lg sm:leading-8">
            記錄開發經驗、研究過程，以及那些值得慢慢想清楚的生活觀察。
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:mt-14 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-14 border-y border-ink/15 py-16 text-center">
            <p className="text-lg text-ink/60">文章正在準備中。</p>
          </div>
        )}
      </Container>
    </main>
  );
}
