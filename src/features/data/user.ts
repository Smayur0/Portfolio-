import { User } from "../types/user";

export const user: User = {
  firstName: "Mayur",
  lastName: "Shelke",
  userName: "Mayur Shelke",
  gender: "male",
  pronouns: "he/him",
  gitUser: "Smayur0",
  // Replace this file in /public (or change the path) to use a new photo.
  // Keep it ~800px wide and under ~150 KB (original full-size copy: /MAYUR-2.jpg).
  avatar: "/mayur-shelke.jpg",
  // Set NEXT_PUBLIC_RESUME_URL in .env / Vercel to a Google Drive share link
  // (shared as "Anyone with the link") or a file in /public like "/resume.pdf".
  // Unset hides the "Download résumé" button.
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL?.trim() ?? "",
  bio: "Building scalable web applications with 3+ years of hands-on experience",
  flipSentences: [
    "Full Stack Developer",
    "Open Source Contributor",
    "Building for the web",
  ],
  address: "Pune, India",
  phoneNumber: "",
  techStack: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Nextjs",
    "TailwindCSS",
    "Nodejs",
    "MongoDB",
    "MySQL",
    "AWS",
  ],
  email: "mayurshelke.dev@gmail.com", // base64 encoded
  website: "https://mayurshelke.vercel.app",
  socials: {
    github: "https://github.com/Smayur0",
    linkedin: "https://linkedin.com/in/Smayur0",
    twitter: "https://x.com/Smayur0",
  },
  jobTitle: "Frontend Developer",
  jobs: [
    {
      title: "Associate Software Engineer",
      company: "Quinite",
    },
    {
      title: "Software Developer",
      company: "iConnect",
    },
  ],
  about: `Full Stack Developer with 3+ years of professional experience building and shipping web applications. I specialize in React, Next.js, TypeScript, and Node.js — from crafting pixel-perfect interfaces to designing robust backend systems with REST APIs, MongoDB, and MySQL. I’ve contributed to open-source projects, led UI revamps, and deployed production applications on AWS and Vercel. I care deeply about clean code, performance, and building products that solve real problems.`,

  namePronunciationUrl: "",
  keywords: [
    "Mayur Shelke",
    "Mayur Shelke developer",
    "Mayur Shelke portfolio",
    "Mayur Shelke Pune",
    "Smayur0",
    "Full Stack Developer",
    "Full Stack Developer Pune",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript",
  ],
  timeZone: "Asia/Kolkata",
  dateCreated: "",
};
