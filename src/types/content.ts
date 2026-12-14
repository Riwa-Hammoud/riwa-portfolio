import type { SocialPlatform, TechKey } from "./icons";

/* ---------- Shared ---------- */

/** Cover image of a project or blog card. Any format works; width and height are read from the file. */
export interface CoverImage {
  /** Path under `public/`, for example `/images/projects/my-app.webp`. */
  src: string;
  alt: string;
  /** Optional CSS object-position, to keep the important part visible when the card crops. */
  position?: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LinkItem {
  label: string;
  href: string;
}

export type NavItem = LinkItem;

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  cvHref: string;
  githubUrl: string;
  socialLinks: SocialLink[];
}

/* ---------- Hero ---------- */

export interface HeroContent {
  greeting: string;
  name: string;
  titleLines: string[];
  subtitle: TextSegment[];
  workCta: LinkItem;
  cvLabel: string;
  portrait: ImageAsset;
}

/* ---------- About ---------- */

export interface TextSegment {
  text: string;
  highlight?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

export interface AboutContent {
  title: string;
  lead: string;
  story: string[];
  contactLabel: string;
}

export interface StatsContent {
  label: string;
  items: Stat[];
}

/* ---------- Career ---------- */

export interface ExperienceArea {
  title: string;
  text: string;
}

export interface Experience {
  id: string;
  /** Key into `CareerContent.organizations`; roles sharing one are listed together. */
  organization: string;
  role: string;
  company: string;
  location: string;
  period: string;
  employmentType: string;
  /** Optional, left out when the role has no fixed work mode. */
  workMode?: string;
  /** Product or stage shown under the role. */
  context?: string;
  summary?: string;
  /** Bullets that are always visible. */
  highlights: string[];
  /** Titled paragraphs that are always visible, two per row on wide screens. */
  areas: ExperienceArea[];
  /** Bullets behind the show details toggle. */
  details: string[];
  tech: string[];
  /** Optional links, for example the product website or a case study. */
  links?: LinkItem[];
}

export interface Organization {
  location: string;
  /** Total time there, shown when it has more than one role. */
  period?: string;
}

export interface CareerContent {
  title: string;
  showLabel: string;
  hideLabel: string;
  showAllLabel: string;
  hideAllLabel: string;
  organizations: Record<string, Organization>;
  experiences: Experience[];
}

/* ---------- Projects and blogs ---------- */

/** Rich text shared by case studies and blog posts. */
export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "cards"; items: { title: string; text: string }[] };

export interface CaseStudySection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

/** Full page behind a project card. Draft pages show a notice and stay out of search. */
export interface CaseStudy {
  summary: string;
  role: string;
  period: string;
  status: string;
  links: LinkItem[];
  /** True while the content is mock text waiting for the author's real answers. */
  draft?: boolean;
  sections: CaseStudySection[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: CoverImage;
  tech: TechKey[];
  /** Without a study the card stays a summary and does not link anywhere. */
  study?: CaseStudy;
}

export interface ProjectsContent {
  title: string;
  subtitle: string;
  actionLabel: string;
  items: Project[];
}

export interface BlogPost {
  /** Used as the URL slug: /blog/<id>. */
  id: string;
  title: string;
  description: string;
  image: CoverImage;
  /** ISO date of the first publication. */
  publishedAt: string;
  tags: string[];
  body: ContentBlock[];
  /** Original LinkedIn post, shown as "Also on LinkedIn". */
  sourceUrl?: string;
}

export interface BlogsContent {
  title: string;
  subtitle: string;
  actionLabel: string;
  items: BlogPost[];
}

/* ---------- Footer ---------- */

export interface FooterContent {
  bio: string;
  navigationHeading: string;
  contactHeading: string;
  copyrightOwner: string;
}

/* ---------- SEO ---------- */

export interface SeoContent {
  /** Page title. The layout adds the site name through its template. */
  title: string;
  /** Meta description, kept under about 160 characters. */
  description: string;
  keywords: string[];
  jobTitle: string;
  /** Two letter ISO country code and display name. */
  country: { code: string; name: string };
  languages: string[];
  /** Topics the person is an authority on, used by structured data and llms.txt. */
  knowsAbout: string[];
  /** Plain sentences describing who this is, reused by llms.txt for AI readers. */
  summary: string[];
}

/* ---------- Credentials ---------- */

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface CredentialEntry {
  name: string;
  issuer: string;
  period: string;
}

export interface LanguageEntry {
  name: string;
  proficiency: string;
}
