import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/features/data/blogs-data";
import SectionHeader from "@/registry/section-header";

const BlogsSection = () => {
  if (blogs.length === 0) return null;

  return (
    <section id="blogs" className="border-border border-t py-14 md:py-20">
      <SectionHeader label="Writing" title="Notes on things I’ve learned" />
      <ul className="divide-border border-border divide-y border-y">
        {blogs.map((blog) => (
          <li key={blog.slug}>
            <Link
              href={`/blog/${blog.slug}`}
              className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="text-foreground group-hover:text-primary flex items-start gap-2 text-base font-medium transition-colors sm:text-lg">
                {blog.title}
                <ArrowUpRight className="mt-1 size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="text-muted-foreground shrink-0 text-sm">
                {blog.date} · {blog.readTime}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BlogsSection;
