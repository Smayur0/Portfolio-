import { user } from "./user";

/** Strip trailing slash so URLs can be joined safely. */
const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_INFO = {
  name: user.userName,
  url: rawUrl.replace(/\/$/, ""),
  role: "Full Stack Developer",
  title: `${user.userName} — Full Stack Developer`,
  description: `${user.userName} is a Full Stack Developer based in ${user.address} with 3+ years of experience building fast, accessible web products with React, Next.js, TypeScript and Node.js.`,
  keywords: user.keywords,
  twitterHandle: "@" + user.socials.twitter.split("/").pop(),
  locale: "en_US",
};
