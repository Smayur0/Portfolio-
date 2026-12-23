import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog/how-ai-actually-works-a-short-story",
        destination: "/blog/how-ai-actually-works",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
