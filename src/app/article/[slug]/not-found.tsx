import Link from "next/link";
import Container from "@/components/Container";

export default function ArticleNotFound() {
  return (
    <main className="flex flex-1 items-center py-20">
      <Container>
        <div className="mx-auto max-w-3xl border-y border-ink/20 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
            404 · Article not found
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            找不到這篇文章
          </h1>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-ink/60">
            文章可能尚未發布、已被移動，或網址有誤。
          </p>

          <Link
            href="/article"
            className="mt-8 inline-flex items-center gap-2 border border-ink px-5 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-page"
          >
            ← 返回文章列表
          </Link>
        </div>
      </Container>
    </main>
  );
}
