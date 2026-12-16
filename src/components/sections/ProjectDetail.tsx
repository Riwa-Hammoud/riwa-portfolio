import Image from "next/image";
import { CaseStudyBreadcrumb } from "@/components/ui/CaseStudyBreadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ContentBlocks } from "@/components/ui/ContentBlocks";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { Icon } from "@/components/ui/Icon";
import { AppLink } from "@/components/ui/AppLink";
import { TOC_ID, TableOfContents } from "@/components/ui/TableOfContents";
import { TechChipList } from "@/components/ui/TechChipList";
import { findNextProject, getProjectPath, getProjectsWithStudy } from "@/lib/content";
import type { CaseStudySection, ProjectDetailProps } from "@/types";

const TOC_MIN_SECTIONS = 5;

const SECTION_TITLE_CLASSES = "text-2xl font-semibold text-foreground md:text-heading";

function SectionTitle({ section }: { section: CaseStudySection }) {
  return (
    <h2 id={`${section.id}-heading`} className={SECTION_TITLE_CLASSES}>
      {section.title}
    </h2>
  );
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { study } = project;
  if (!study) return null;

  const facts = [
    { label: "Role", value: study.role },
    { label: "Period", value: study.period },
    ...(study.facts ?? []),
  ];
  const next = findNextProject(project.id);
  const hasToc = study.sections.length >= TOC_MIN_SECTIONS;

  return (
    <article className="pb-8">
      <CaseStudyBreadcrumb
        project={{ title: project.title }}
        projects={getProjectsWithStudy().map((item) => ({
          key: item.id,
          label: item.title,
          href: getProjectPath(item),
          current: item.id === project.id,
        }))}
        sections={study.sections.map(({ id, title }) => ({ id, title }))}
        tocId={hasToc ? TOC_ID : null}
      />
      <Container size="narrow" className="flex flex-col gap-10 pt-6 md:gap-14">
        <header className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-display font-semibold text-foreground">{project.title}</h1>
            <p className="text-lg leading-7 text-lavender md:text-xl md:leading-8">{study.summary}</p>
          </div>
          {study.draft ? <DraftNotice /> : null}

          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-card border border-border bg-card p-5">
            {facts.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="font-medium text-foreground">{item.value}</dd>
              </div>
            ))}
            <div className="col-span-full flex flex-col gap-1">
              <dt className="text-sm text-muted">Status</dt>
              <dd className="font-medium text-foreground">{study.status}</dd>
            </div>
            <div className="col-span-full flex flex-col gap-2">
              <dt className="text-sm text-muted">Built with</dt>
              <dd>
                <TechChipList items={project.tech} />
              </dd>
            </div>
          </dl>

          {study.links.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              {study.links.map((link, index) => (
                <ButtonLink
                  key={link.href + link.label}
                  href={link.href}
                  variant={index === 0 ? "primary" : "secondary"}
                >
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          ) : null}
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

        {study.highlights?.length ? (
          <section aria-labelledby="in-short-heading" className="flex flex-col gap-4">
            <h2 id="in-short-heading" className={SECTION_TITLE_CLASSES}>
              In short
            </h2>
            <ul className="flex flex-col gap-3">
              {study.highlights.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-7 text-foreground">
                  <Icon name="check" className="mt-1.5 size-4 shrink-0 text-accent-soft" />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {hasToc ? (
          <TableOfContents items={study.sections.map(({ id, title }) => ({ id, title }))} />
        ) : null}

        <div className="flex flex-col gap-10 md:gap-14">
          {study.sections.map((section) =>
            section.collapsed ? (
              <details
                key={section.id}
                id={section.id}
                className="group scroll-mt-14 rounded-card border border-border bg-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 marker:hidden md:p-6 [&::-webkit-details-marker]:hidden">
                  <SectionTitle section={section} />
                  <Icon
                    name="chevronDown"
                    className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="px-5 pb-6 md:px-6">
                  <ContentBlocks blocks={section.blocks} />
                </div>
              </details>
            ) : (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="flex scroll-mt-14 flex-col gap-4"
              >
                <SectionTitle section={section} />
                <ContentBlocks blocks={section.blocks} />
              </section>
            ),
          )}
        </div>

        <nav aria-label="More case studies" className="flex flex-col gap-4 border-t border-border pt-10">
          <p className="text-sm text-muted">Next case study</p>
          <Card className="transition-colors hover:border-blue/50">
            <AppLink
              href={getProjectPath(next)}
              className="group flex items-center justify-between gap-4 p-5 after:absolute after:inset-0 after:content-['']"
            >
              <span className="flex flex-col gap-1">
                <span className="text-sm text-muted">{next.eyebrow}</span>
                <span className="font-display text-xl font-semibold text-foreground">{next.title}</span>
              </span>
              <Icon
                name="arrowRight"
                className="size-5 shrink-0 text-blue transition-transform group-hover:translate-x-0.5 group-hover:text-blue-hover"
              />
            </AppLink>
          </Card>
        </nav>
      </Container>
    </article>
  );
}
