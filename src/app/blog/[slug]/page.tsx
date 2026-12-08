import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { BlogPostView } from "@/components/sections/BlogPostView";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogsContent } from "@/data/blogs";
import { findPost } from "@/lib/content";
import { buildPostJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogsContent.items.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.id}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.id}`,
      publishedTime: post.publishedAt,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={buildPostJsonLd(post)} />
      <PageShell>
        <BlogPostView post={post} />
      </PageShell>
    </>
  );
}
