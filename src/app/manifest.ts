import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/features/data/site";
import { user } from "@/features/data/user";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_INFO.title,
    short_name: SITE_INFO.name,
    description: SITE_INFO.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [{ src: user.avatar, sizes: "any", type: "image/jpeg" }],
  };
}
