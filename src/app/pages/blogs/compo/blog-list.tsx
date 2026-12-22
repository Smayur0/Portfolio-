import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Blog } from "@/features/types/blog";

type BlogListProps = {
  blogs: Blog[];
  /** Show description and tags under each title (used on /blog). */
  detailed?: boolean;
  /** Heading level for titles, so the page outline stays correct. */
  as?: "h2" | "h3";
};

const BlogList = ({
  blogs,
  detailed = false,
  as: Title = "h3",
}: BlogListProps) => {
  return (
    <ul className="divide-border border-border divide-y border-y">
      {blogs.map((blog) => (
        <li key={blog.slug}>
          <Link
            href={`/blog/${blog.slug}`}
            className={
              detailed
                ? "group grid gap-1.5 py-6 md:grid-cols-[160px_1fr] md:gap-10"
                : "group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            }
          >
            {detailed && (
              <span className="text-muted-foreground text-sm font-medium md:pt-1">
                {blog.date}
              </span>
            )}
            <div className="min-w-0">
              <Title className="text-foreground group-hover:text-primary flex items-start gap-2 text-base font-medium transition-colors sm:text-lg">
                {blog.title}
                <ArrowUpRight className="mt-1 size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </Title>
              {detailed && (
                <>
                  <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm leading-relaxed sm:text-base">
                    {blog.description}
                  </p>
                  <p className="text-muted-foreground mt-3 text-xs sm:text-sm">
                    {blog.readTime}
                    {blog.tags.length > 0 && <> · {blog.tags.join(", ")}</>}
                  </p>
                </>
              )}
            </div>
            {!detailed && (
              <span className="text-muted-foreground shrink-0 text-sm">
                {blog.date} · {blog.readTime}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default BlogList;
