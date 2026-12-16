import { blogsContent } from "@/data/blogs";
import { projectsContent } from "@/data/projects";
import type { BlogPost, Project } from "@/types";

export const getProjectPath = (project: Project) => `/projects/${project.id}`;
export const getPostPath = (post: BlogPost) => `/blog/${post.id}`;

/** Projects that have a full page. */
export const getProjectsWithStudy = (): Project[] =>
  projectsContent.items.filter((project) => project.study);

export const findProject = (slug: string): Project | undefined =>
  getProjectsWithStudy().find((project) => project.id === slug);

/** The project after this one in the list, wrapping to the first. */
export const findNextProject = (slug: string): Project => {
  const projects = getProjectsWithStudy();
  const index = projects.findIndex((project) => project.id === slug);
  return projects[(index + 1) % projects.length];
};

export const findPost = (slug: string): BlogPost | undefined =>
  blogsContent.items.find((post) => post.id === slug);

/** Projects whose page is final: it has a study that is no longer a draft. */
export const getPublishedProjects = (): Project[] =>
  getProjectsWithStudy().filter((project) => !project.study?.draft);
