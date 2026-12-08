import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { MediaCard } from "@/components/ui/MediaCard";
import { getPostPath } from "@/lib/content";
import { getCardLayout, isFeaturedCard } from "@/lib/layout";
import type { BlogIndexProps } from "@/types";

export function BlogIndex({ content }: BlogIndexProps) {
  const { items, actionLabel } = content;
  const layout = getCardLayout(items.length);

  return (
    <section aria-labelledby="blog-heading" className="pt-28 pb-section">
      <Container size="cards" className="flex flex-col gap-8">
        <BackLink href="/#blogs">Back to home</BackLink>
        <div className="flex flex-col gap-2">
          <h1 id="blog-heading" className="text-display font-semibold text-foreground">
            Blog
          </h1>
          <p className="text-statement text-lavender">{content.subtitle}</p>
        </div>
        <ul className={`grid ${layout.gridClasses}`}>
          {items.map((post, index) => {
            const featured = isFeaturedCard(index, layout);
            return (
              <li key={post.id} className={featured ? "sm:col-span-2 lg:col-span-full" : undefined}>
                <MediaCard
                  title={post.title}
                  description={post.description}
                  image={post.image}
                  href={getPostPath(post)}
                  actionLabel={actionLabel}
                  featured={featured}
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
