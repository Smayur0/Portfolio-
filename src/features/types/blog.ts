export type Blog = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  date: string;
  readTime: string;
  tags: string[];
  author?: string;
  content: string[];
  /** External sources and tools, listed at the end of the article. */
  references?: BlogReference[];
};

export type BlogReference = {
  title: string;
  url: string;
  /** One line on what the reader will find there. */
  description?: string;
};
