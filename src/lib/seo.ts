import { blogsContent } from "@/data/blogs";
import { careerContent } from "@/data/career";
import { credentials, education, languageProficiency } from "@/data/credentials";
import { navItems } from "@/data/navigation";
import { projectsContent } from "@/data/projects";
import { seoContent } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { getPostPath, getProjectPath, getPublishedProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-url";
import { TECH_LABELS } from "@/lib/tech";
import type { BlogPost, Project } from "@/types";

/** Absolute URLs of the profiles that belong to the person, email excluded. */
function getProfileUrls(): string[] {
  return siteConfig.socialLinks
    .filter((link) => link.platform !== "email")
    .map((link) => link.href);
}

function describeTech(project: Project): string | undefined {
  return project.tech.length > 0
    ? project.tech.map((key) => TECH_LABELS[key]).join(", ")
    : undefined;
}

/**
 * One schema.org graph for the page. Entities reference each other by @id so
 * search engines and AI systems resolve "Riwa Hammoud" to a single person.
 */
export function buildJsonLd() {
  const origin = absoluteUrl("/");
  const personId = `${origin}#person`;
  const websiteId = `${origin}#website`;
  const profiles = getProfileUrls();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: origin,
        name: siteConfig.name,
        description: seoContent.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${origin}#webpage`,
        url: origin,
        name: seoContent.title,
        description: seoContent.description,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: origin,
        image: absoluteUrl("/images/riwa-portrait.png"),
        jobTitle: seoContent.jobTitle,
        description: seoContent.summary.join(" "),
        email: siteConfig.email,
        address: { "@type": "PostalAddress", addressCountry: seoContent.country.code },
        knowsAbout: seoContent.knowsAbout,
        knowsLanguage: seoContent.languages,
        alumniOf: education.map((entry) => ({
          "@type": "CollegeOrUniversity",
          name: entry.institution,
        })),
        hasCredential: credentials.map((credential) => ({
          "@type": "EducationalOccupationalCredential",
          name: credential.name,
          recognizedBy: { "@type": "Organization", name: credential.issuer },
        })),
        ...(profiles.length > 0 ? { sameAs: profiles } : {}),
      },
      {
        "@type": "ItemList",
        "@id": `${origin}#projects`,
        name: projectsContent.title,
        itemListElement: projectsContent.items.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            image: absoluteUrl(project.image.src),
            creator: { "@id": personId },
            ...(getPublishedProjects().includes(project)
              ? { url: absoluteUrl(getProjectPath(project)) }
              : {}),
            ...(describeTech(project) ? { keywords: describeTech(project) } : {}),
          },
        })),
      },
    ],
  };
}

/** Short, link-first summary for AI crawlers, served at /llms.txt. */
export function buildLlmsTxt(): string {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${seoContent.description}`,
    "",
    ...seoContent.summary,
    "",
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): overview, projects, career and contact details`,
    ...blogsContent.items.map(
      (post) => `- [${post.title}](${absoluteUrl(getPostPath(post))}): ${post.description}`,
    ),
    ...getPublishedProjects().map(
      (project) =>
        `- [${project.title} case study](${absoluteUrl(getProjectPath(project))}): ${project.study?.summary ?? ""}`,
    ),
    ...navItems.map(
      (item) => `- [${item.label}](${absoluteUrl(item.href)}): section of the home page`,
    ),
    `- [Full profile for AI readers](${absoluteUrl("/llms-full.txt")}): career history, projects and contact in plain text`,
    "",
    "## Contact",
    "",
    `- Email: ${siteConfig.email}`,
    ...getProfileUrls().map((url) => `- Profile: ${url}`),
    "",
  ];

  return lines.join("\n");
}

/** Complete plain text profile, served at /llms-full.txt. */
export function buildLlmsFullTxt(): string {
  const career = careerContent.experiences.flatMap((job) => [
    `### ${job.role}, ${job.company}`,
    `${job.location} | ${job.period} | ${[job.employmentType, job.workMode].filter(Boolean).join(" | ")}`,
    "",
    ...(job.summary ? [job.summary] : []),
    ...job.areas.map((area) => `- ${area.title}: ${area.text}`),
    ...[...job.highlights, ...job.details].map((item) => `- ${item}`),
    `Technologies: ${job.tech.join(", ")}`,
    "",
  ]);

  const projects = projectsContent.items.flatMap((project) => [
    `### ${project.title}`,
    project.description,
    ...(describeTech(project) ? [`Technologies: ${describeTech(project)}`] : []),
    ...(getPublishedProjects().includes(project)
      ? [`Case study: ${absoluteUrl(getProjectPath(project))}`]
      : []),
    "",
  ]);

  const posts = blogsContent.items.map(
    (post) => `- ${post.title}: ${post.description} (${absoluteUrl(getPostPath(post))})`,
  );

  const educationLines = education.map(
    (entry) => `- ${entry.degree}, ${entry.institution}, ${entry.location} (${entry.period})`,
  );
  const credentialLines = credentials.map(
    (credential) => `- ${credential.name}, ${credential.issuer} (${credential.period})`,
  );
  const languageLines = languageProficiency.map((entry) => `- ${entry.name}: ${entry.proficiency}`);

  return [
    `# ${siteConfig.name}`,
    "",
    `> ${seoContent.description}`,
    "",
    ...seoContent.summary,
    "",
    "## Career",
    "",
    ...career,
    "## Projects",
    "",
    ...projects,
    "## Field Notes",
    "",
    ...posts,
    "",
    "## Skills and topics",
    "",
    seoContent.knowsAbout.join(", "),
    "",
    "## Education",
    "",
    ...educationLines,
    "",
    "## Certifications",
    "",
    ...credentialLines,
    "",
    "## Languages",
    "",
    ...languageLines,
    "",
    "## Contact",
    "",
    `- Email: ${siteConfig.email}`,
    `- Phone: ${siteConfig.phone}`,
    `- Website: ${absoluteUrl("/")}`,
    ...getProfileUrls().map((url) => `- Profile: ${url}`),
    "",
  ].join("\n");
}

/** Graph for a published case study page. */
export function buildProjectJsonLd(project: Project) {
  const url = absoluteUrl(getProjectPath(project));
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: project.title,
    description: project.study?.summary ?? project.description,
    image: absoluteUrl(project.image.src),
    inLanguage: "en",
    creator: { "@type": "Person", "@id": `${absoluteUrl("/")}#person`, name: siteConfig.name },
    ...(describeTech(project) ? { keywords: describeTech(project) } : {}),
  };
}

/** Graph for a blog post page. */
export function buildPostJsonLd(post: BlogPost) {
  const url = absoluteUrl(getPostPath(post));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image.src),
    datePublished: post.publishedAt,
    inLanguage: "en",
    keywords: post.tags.join(", "),
    author: { "@type": "Person", "@id": `${absoluteUrl("/")}#person`, name: siteConfig.name },
  };
}
