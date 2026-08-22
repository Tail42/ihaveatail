export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  tags: string[];
};

export type Post = PostSummary & {
  contentHtml: string;
};
