import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import remarkFlexibleMarkers from "remark-flexible-markers";
import { defaultSchema } from "hast-util-sanitize";

import type {
  Post,
  PostSummary,
} from "@/types/post";

const postsDirectory = path.join(
  process.cwd(),
  "content",
  "posts"
);

const markdownSanitizeSchema = {
  ...defaultSchema,
  tagNames: [
    ...(defaultSchema.tagNames ?? []),
    "mark",
  ],
  attributes: {
    ...defaultSchema.attributes,
    mark: ["className"],
  },
};

type PostFrontMatter = {
  title?: string;
  excerpt?: string;
  date?: string;
  coverImage?: string;
  tags?: string[];
  published?: boolean;
};

type ValidPostFrontMatter = PostFrontMatter & {
  title: string;
  date: string;
};

function getMarkdownFilenames() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith(".md"));
}

function getFrontMatter(
  filename: string,
  data: Record<string, unknown>
): ValidPostFrontMatter {
  const frontMatter = data as PostFrontMatter;

  if (
    typeof frontMatter.title !== "string" ||
    frontMatter.title.trim() === "" ||
    typeof frontMatter.date !== "string" ||
    frontMatter.date.trim() === ""
  ) {
    throw new Error(`${filename} 缺少 title 或 date`);
  }

  if (
    frontMatter.tags !== undefined &&
    (!Array.isArray(frontMatter.tags) ||
      !frontMatter.tags.every((tag) => typeof tag === "string"))
  ) {
    throw new Error(`${filename} 的 tags 必須是字串陣列`);
  }

  return frontMatter as ValidPostFrontMatter;
}

function createPostSummary(
  filename: string
): PostSummary | null {
  const slug = filename.replace(/\.md$/, "");

  const filePath = path.join(
    postsDirectory,
    filename
  );

  const fileContent = fs.readFileSync(
    filePath,
    "utf8"
  );

  const { data } = matter(fileContent);
  const frontMatter = getFrontMatter(filename, data);

  // 沒有明確寫 false 時，預設公開
  if (frontMatter.published === false) {
    return null;
  }

  return {
    slug,
    title: frontMatter.title,
    excerpt: frontMatter.excerpt ?? "",
    date: frontMatter.date,
    coverImage:
      frontMatter.coverImage ?? "/icon.png",
    tags: frontMatter.tags ?? [],
  };
}

export function getAllPosts(): PostSummary[] {
  return getMarkdownFilenames()
    .map(createPostSummary)
    .filter(
      (post): post is PostSummary => post !== null
    )
    .sort(
      (a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime()
    );
}

export async function getPostBySlug(
  slug: string
): Promise<Post | null> {
  // 防止 slug 被拿來讀取其他資料夾
  if (path.basename(slug) !== slug) {
    return null;
  }

  const filePath = path.join(
    postsDirectory,
    `${slug}.md`
  );

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(
    filePath,
    "utf8"
  );

  const { data, content } = matter(fileContent);
  const frontMatter = getFrontMatter(`${slug}.md`, data);

  if (
    frontMatter.published === false
  ) {
    return null;
  }

  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkFlexibleMarkers)
    .use(remarkHtml, {
      sanitize: markdownSanitizeSchema,
    })
    .process(content);

  return {
    slug,
    title: frontMatter.title,
    excerpt: frontMatter.excerpt ?? "",
    date: frontMatter.date,
    coverImage:
      frontMatter.coverImage ?? "/icon.png",
    tags: frontMatter.tags ?? [],
    contentHtml: processedContent.toString(),
  };
}
