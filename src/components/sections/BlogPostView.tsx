import Image from "next/image";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { ContentBlocks } from "@/components/ui/ContentBlocks";
import { Chip } from "@/components/ui/Chip";
import { AppLink } from "@/components/ui/AppLink";
import { formatDate, getReadingMinutes } from "@/lib/format";
import type { BlogPostViewProps } from "@/types";

export function BlogPostView({ post }: BlogPostViewProps) {
  return (
    <article className="pt-10">
      <Container size="narrow" className="flex flex-col gap-8">
        <BackLink href="/#notes">Back to notes</BackLink>

        <header className="flex flex-col gap-4">
          <p className="text-sm text-muted">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {" | "}
            {getReadingMinutes(post.body)} min read
          </p>
          <h1 className="text-display font-semibold text-foreground">{post.title}</h1>
          <ul aria-label="Topics" className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
        </header>

        <div className="relative aspect-[3/2] overflow-hidden rounded-card border border-border">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 800px, 92vw"
            style={post.image.position ? { objectPosition: post.image.position } : undefined}
            className="object-cover"
          />
        </div>

        <ContentBlocks blocks={post.body} />

        {post.sourceUrl ? (
          <p className="text-sm text-muted">
            Originally shared on{" "}
            <AppLink href={post.sourceUrl} className="text-accent-soft underline underline-offset-4 transition-colors duration-200 hover:text-foreground">
              LinkedIn
            </AppLink>
            .
          </p>
        ) : null}
      </Container>
    </article>
  );
}
