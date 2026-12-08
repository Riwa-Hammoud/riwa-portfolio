import type { MetadataRoute } from "next";
import { blogsContent } from "@/data/blogs";
import { getPublishedProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/blog"), changeFrequency: "monthly", priority: 0.7 },
    ...blogsContent.items.map((post) => ({
      url: absoluteUrl(`/blog/${post.id}`),
      lastModified: new Date(post.publishedAt),
      priority: 0.6,
    })),
    ...getPublishedProjects().map((project) => ({
      url: absoluteUrl(`/projects/${project.id}`),
      priority: 0.8,
    })),
  ];
}
