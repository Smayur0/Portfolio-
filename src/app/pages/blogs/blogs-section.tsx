import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogsByDate } from "@/features/data/blogs-data";
import SectionHeader from "@/registry/section-header";
import BlogList from "./compo/blog-list";

const LATEST_COUNT = 3;

const BlogsSection = () => {
  if (blogsByDate.length === 0) return null;

  return (
    <section id="blogs" className="border-border border-t py-14 md:py-20">
      <SectionHeader label="Writing" title="Notes on things I’ve learned" />
      <BlogList blogs={blogsByDate.slice(0, LATEST_COUNT)} />
      <Link
        href="/blog"
        className="text-primary mt-6 inline-flex min-h-10 w-fit items-center gap-1 text-sm font-medium hover:underline"
      >
        View all articles <ArrowRight className="size-4" />
      </Link>
    </section>
  );
};

export default BlogsSection;
