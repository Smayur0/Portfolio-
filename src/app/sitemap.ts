import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/features/data/site";
import { blogsByDate as blogs } from "@/features/data/blogs-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogEntries: MetadataRoute.Sitemap = blogs.map((blog) => {
    const date = new Date(blog.date);
    return {
      url: `${SITE_INFO.url}/blog/${blog.slug}`,
      lastModified: isNaN(date.getTime()) ? new Date() : date,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  return [
    {
      url: SITE_INFO.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_INFO.url}/about`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_INFO.url}/blog`,
      lastModified: blogEntries[0]?.lastModified ?? new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogEntries,
  ];
}
