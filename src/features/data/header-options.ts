export type OPTIONS = {
  label: string;
  /** Id of the matching section on the home page */
  value: string;
  href: string;
};

/** Keep in the order the sections appear on the home page (used for scroll-spy). */
export const options: OPTIONS[] = [
  { label: "Home", value: "home", href: "/#home" },
  { label: "Work", value: "experience", href: "/#experience" },
  { label: "Skills", value: "tech-stack", href: "/#tech-stack" },
  { label: "Projects", value: "projects", href: "/#projects" },
  { label: "Blogs", value: "blogs", href: "/#blogs" },
  { label: "About", value: "about", href: "/about" },
];
