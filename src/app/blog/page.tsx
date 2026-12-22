import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogsByDate } from "@/features/data/blogs-data";
import { personId } from "@/features/data/person-schema";
import { SITE_INFO } from "@/features/data/site";
import { user } from "@/features/data/user";
import JsonLd from "@/registry/json-ld";
import BlogList from "../pages/blogs/compo/blog-list";

const title = "Blog";
const description = `Articles by ${user.userName} on web development: React, Next.js, Node.js, performance and the lessons learned building real products.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: SITE_INFO.name,
    title: `${title} | ${SITE_INFO.name}`,
    description,
    locale: SITE_INFO.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_INFO.name}`,
    description,
    creator: SITE_INFO.twitterHandle,
  },
};

const toIsoDate = (value: string) => {
  const date = new Date(value);
  return isNaN(date.getTime()) ? undefined : date.toISOString();
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_INFO.url}/blog#blog`,
  url: `${SITE_INFO.url}/blog`,
  name: `${SITE_INFO.name} — ${title}`,
  description,
  inLanguage: "en",
  isPartOf: { "@id": `${SITE_INFO.url}/#website` },
  author: { "@id": personId },
  blogPost: blogsByDate.map((blog) => ({
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    url: `${SITE_INFO.url}/blog/${blog.slug}`,
    datePublished: toIsoDate(blog.date),
  })),
};

const BlogIndexPage = () => {
  return (
    <section className="py-8 sm:py-12 md:pb-20">
      <JsonLd data={structuredData} />

      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>

      <header className="mb-10 max-w-2xl md:mb-14">
        <h1 className="font-display text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="text-muted-foreground mt-4 leading-relaxed">
          Notes on things I’ve learned building for the web.{" "}
          {blogsByDate.length}{" "}
          {blogsByDate.length === 1 ? "article" : "articles"}.
        </p>
      </header>

      {blogsByDate.length > 0 ? (
        <BlogList blogs={blogsByDate} detailed as="h2" />
      ) : (
        <p className="text-muted-foreground">
          No articles yet. Check back soon.
        </p>
      )}
    </section>
  );
};

export default BlogIndexPage;
