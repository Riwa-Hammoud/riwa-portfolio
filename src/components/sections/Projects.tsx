import { Container } from "@/components/ui/Container";
import { MediaCard } from "@/components/ui/MediaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechChipList } from "@/components/ui/TechChipList";
import { getProjectPath } from "@/lib/content";
import { getCardLayout, isFeaturedCard } from "@/lib/layout";
import type { ProjectsProps } from "@/types";

export function Projects({ content }: ProjectsProps) {
  const { title, subtitle, actionLabel, items } = content;
  const layout = getCardLayout(items.length);

  return (
    <Section id="projects" aria-labelledby="projects-heading">
      <Container size="content">
        <SectionHeading
          id="projects-heading"
          title={title}
          subtitle={subtitle}
          className="reveal-item"
        />

        <ul className={`grid ${layout.gridClasses}`}>
          {items.map((project, index) => {
            const featured = isFeaturedCard(index, layout);
            return (
              <li
                key={project.id}
                className={`reveal-item${featured ? " sm:col-span-2 lg:col-span-full" : ""}`}
              >
                <MediaCard
                  title={project.title}
                  eyebrow={project.eyebrow}
                  highlights={project.highlights}
                  description={project.description}
                  image={project.image}
                  href={project.study ? getProjectPath(project) : undefined}
                  actionLabel={actionLabel}
                  featured={featured}
                  footer={project.tech.length > 0 ? <TechChipList items={project.tech} /> : null}
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
