import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The blog index and three posts were removed; keep old links from breaking.
  async redirects() {
    return [
      "/blog",
      "/blog/mvp-schema-lesson",
      "/blog/price-vs-time",
      "/blog/code-architecture-mentorship",
    ].map((source) => ({ source, destination: "/#notes", permanent: true }));
  },
};

export default nextConfig;
