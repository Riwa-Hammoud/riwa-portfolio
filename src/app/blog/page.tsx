import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { blogsContent } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog",
  description: blogsContent.subtitle,
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog" },
};

export default function BlogPage() {
  return (
    <PageShell>
      <BlogIndex content={blogsContent} />
    </PageShell>
  );
}
