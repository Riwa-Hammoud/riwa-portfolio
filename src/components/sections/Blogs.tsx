import { Container } from "@/components/ui/Container";
import { MediaCard } from "@/components/ui/MediaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPostPath } from "@/lib/content";
import { getCardLayout } from "@/lib/layout";
import type { BlogsProps } from "@/types";

export function Blogs({ content }: BlogsProps) {
  const { title, subtitle, actionLabel, items } = content;
  const layout = getCardLayout(items.length);

  return (
    <Section id="notes" aria-labelledby="notes-heading">
      <Container size="content" className="flex flex-col gap-8">
        <SectionHeading
          id="notes-heading"
          title={title}
          subtitle={subtitle}
          className="reveal-item"
        />

        <ul className={`grid ${layout.gridClasses}`}>
          {items.map((post) => (
            <li key={post.id} className="reveal-item">
              <MediaCard
                title={post.title}
                description={post.description}
                image={post.image}
                href={getPostPath(post)}
                actionLabel={actionLabel}
              />
            </li>
          ))}
        </ul>

      </Container>
    </Section>
  );
}
