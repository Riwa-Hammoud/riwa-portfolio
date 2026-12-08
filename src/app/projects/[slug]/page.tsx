import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { JsonLd } from "@/components/ui/JsonLd";
import { findProject, getProjectsWithStudy } from "@/lib/content";
import { buildProjectJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectsWithStudy().map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project?.study) return {};

  return {
    title: `${project.title} case study`,
    description: project.study.summary,
    alternates: { canonical: `/projects/${project.id}` },
    robots: project.study.draft ? { index: false, follow: false } : undefined,
    openGraph: { type: "article", url: `/projects/${project.id}` },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  return (
    <>
      {project.study?.draft ? null : <JsonLd data={buildProjectJsonLd(project)} />}
      <PageShell>
        <ProjectDetail project={project} />
      </PageShell>
    </>
  );
}
