import { blogs } from "./blogs-data";
import { options } from "./header-options";
import { projects } from "./project-data";

export type SearchItem = {
  label: string;
  group: "Page" | "Project" | "Blog";
  href: string;
  /** Extra text to match against, not displayed */
  keywords?: string;
};

/** Built on the server so blog content stays out of the client bundle. */
export const searchItems: SearchItem[] = [
  ...options.map(({ label, href }) => ({
    label,
    href,
    group: "Page" as const,
  })),
  { label: "Contact", href: "/#contact", group: "Page", keywords: "hire email" },
  ...projects.map((p) => ({
    label: p.title,
    href: "/#projects",
    group: "Project" as const,
    keywords: p.technologies.join(" "),
  })),
  ...blogs.map((b) => ({
    label: b.title,
    href: `/blog/${b.slug}`,
    group: "Blog" as const,
    keywords: b.tags.join(" "),
  })),
];
