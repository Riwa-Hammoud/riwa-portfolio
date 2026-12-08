import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaCard } from "@/components/ui/MediaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPostPath } from "@/lib/content";
import { getCardLayout } from "@/lib/layout";
import type { BlogsProps } from "@/types";

const HOME_POST_LIMIT = 3;

export function Blogs({ content }: BlogsProps) {
  const { title, subtitle, actionLabel, items, viewAll } = content;
  const latest = items.slice(0, HOME_POST_LIMIT);
  const layout = getCardLayout(latest.length);

  return (
    <Section id="blogs" aria-labelledby="blogs-heading">
      <Container size="cards" className="flex flex-col gap-8">
        <SectionHeading
          id="blogs-heading"
          title={title}
          subtitle={subtitle}
          className="reveal-item"
        />

        <ul className={`grid ${layout.gridClasses}`}>
          {latest.map((post) => (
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

        {viewAll ? (
          <div className="reveal-item flex justify-center">
            <ButtonLink href={viewAll.href}>{viewAll.label}</ButtonLink>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
