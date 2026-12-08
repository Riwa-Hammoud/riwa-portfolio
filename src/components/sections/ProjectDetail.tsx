import Image from "next/image";
import { BackLink } from "@/components/ui/BackLink";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentBlocks } from "@/components/ui/ContentBlocks";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { TechIconList } from "@/components/ui/TechIconList";
import type { ProjectDetailProps } from "@/types";

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { study } = project;
  if (!study) return null;

  const meta = [
    { label: "Status", value: study.status },
    { label: "Role", value: study.role },
    { label: "Period", value: study.period },
  ];

  return (
    <article className="pt-28 pb-section">
      <Container size="narrow" className="flex flex-col gap-8">
        <BackLink href="/#projects">Back to projects</BackLink>

        <header className="flex flex-col gap-5">
          <h1 className="text-display font-semibold text-foreground">{project.title}</h1>
          <p className="text-xl leading-8 text-lavender">{study.summary}</p>
          {study.draft ? <DraftNotice /> : null}

          <dl className="grid gap-4 sm:grid-cols-3">
            {meta.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="font-medium text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            {study.links.map((link, index) => (
              <ButtonLink
                key={link.href + link.label}
                href={link.href}
                variant={index === 0 ? "primary" : "outline"}
              >
                {link.label}
              </ButtonLink>
            ))}
            <TechIconList items={project.tech} className="ml-2" />
          </div>
        </header>

        <div className="relative aspect-[3/2] overflow-hidden rounded-card border border-border">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 800px, 92vw"
            style={project.image.position ? { objectPosition: project.image.position } : undefined}
            className="object-cover"
          />
        </div>

        {study.sections.map((section) => (
          <section key={section.id} aria-labelledby={`${section.id}-heading`} className="flex flex-col gap-4">
            <h2 id={`${section.id}-heading`} className="text-heading font-semibold text-foreground">
              {section.title}
            </h2>
            <ContentBlocks blocks={section.blocks} />
          </section>
        ))}
      </Container>
    </article>
  );
}
