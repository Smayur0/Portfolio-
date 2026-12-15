import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { blogs } from "@/features/data/blogs-data";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Metadata } from "next";
import JsonLd from "@/registry/json-ld";
import { SITE_INFO } from "@/features/data/site";

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) return {};

  const url = `/blog/${blog.slug}`;
  const published = toIsoDate(blog.date);

  return {
    title: blog.title,
    description: blog.description,
    keywords: blog.tags,
    authors: [{ name: blog.author || SITE_INFO.name, url: SITE_INFO.url }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: blog.title,
      description: blog.description,
      siteName: SITE_INFO.name,
      publishedTime: published,
      authors: [blog.author || SITE_INFO.name],
      tags: blog.tags,
      images: [{ url: blog.image, alt: blog.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      creator: SITE_INFO.twitterHandle,
      images: [blog.image],
    },
  };
}

function toIsoDate(value: string) {
  const date = new Date(value);
  return isNaN(date.getTime()) ? undefined : date.toISOString();
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: blog.image,
    datePublished: toIsoDate(blog.date),
    keywords: blog.tags.join(", "),
    url: `${SITE_INFO.url}/blog/${blog.slug}`,
    mainEntityOfPage: `${SITE_INFO.url}/blog/${blog.slug}`,
    author: {
      "@type": "Person",
      "@id": `${SITE_INFO.url}/#person`,
      name: blog.author || SITE_INFO.name,
      url: SITE_INFO.url,
    },
  };

  return (
    <article className="mx-auto max-w-3xl py-8 sm:py-12">
      <JsonLd data={articleData} />
      {/* Back Button */}
      <Link
        href="/#blogs"
        className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ArrowLeft className="size-4" />
        Back to blogs
      </Link>

      {/* Cover Image */}
      <div className="relative mb-6 h-56 w-full overflow-hidden rounded-lg sm:h-64 md:h-72 lg:h-80">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Tags */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {blog.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="text-xs font-medium">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-foreground mb-2 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
        {blog.title}
      </h1>

      {/* Subtitle */}
      <p className="text-muted-foreground mb-4 text-base sm:text-lg">
        {blog.subtitle}
      </p>

      {/* Meta */}
      <div className="text-muted-foreground mb-6 flex flex-wrap items-center gap-4 text-sm">
        {blog.author && <span className="font-medium">{blog.author}</span>}
        <span className="flex items-center gap-1">
          <Calendar className="size-3.5" />
          {blog.date}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="size-3.5" />
          {blog.readTime}
        </span>
      </div>

      <Separator className="mb-8" />

      {/* Content */}
      <div className="space-y-4">
        {blog.content.map((paragraph, index) => {
          if (paragraph.startsWith("## ")) {
            return (
              <h2
                key={index}
                className="text-foreground mt-8 mb-2 text-xl font-bold sm:text-2xl"
              >
                {paragraph.replace("## ", "")}
              </h2>
            );
          }
          return (
            <p
              key={index}
              className="text-foreground/85 text-sm leading-relaxed sm:text-base sm:leading-7"
            >
              {paragraph}
            </p>
          );
        })}
      </div>

      <Separator className="my-8" />

      {/* Footer */}
      <Link
        href="/#blogs"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ArrowLeft className="size-4" />
        Back to all blogs
      </Link>
    </article>
  );
}
