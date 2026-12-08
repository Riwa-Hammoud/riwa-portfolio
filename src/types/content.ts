import type { IconName, SocialPlatform, TechKey } from "./icons";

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
  subtitle: string;
  command: string;
  cvLabel: string;
  portrait: ImageAsset;
}

export type OrbitTile = "circle" | "rounded" | "none";
export type OrbitTone = "brand" | "muted" | "contrast";

export interface OrbitItem {
  id: string;
  label: string;
  icon: IconName;
  /** Index into `OrbitConfig.rings`. */
  ringIndex: number;
  /** Degrees, clockwise from the positive x axis. */
  angle: number;
  /** Width of the badge in stage pixels. */
  size: number;
  /** Width divided by height. Defaults to 1. */
  aspect?: number;
  tile: OrbitTile;
  tone: OrbitTone;
  /** Rotation in degrees. */
  rotate?: number;
}

export interface OrbitConfig {
  /** Design size of the portrait stage in pixels. Everything scales from it. */
  stage: { width: number; height: number };
  /** Centre of the rings inside the stage. */
  center: { x: number; y: number };
  /** Ring radii in stage pixels. */
  rings: number[];
  items: OrbitItem[];
}

/* ---------- Tag marquee ---------- */

export interface MarqueeRowConfig {
  /** Index of the tag the row starts with. */
  startAt: number;
  /** Seconds for one full loop. Larger is slower. */
  duration: number;
  /** Direction the row travels. */
  direction: "left" | "right";
}

export interface MarqueeContent {
  label: string;
  tags: string[];
  rows: MarqueeRowConfig[];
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
  statement: TextSegment[];
  stats: Stat[];
}

/* ---------- Career ---------- */

export type ExperienceSectionIcon = Extract<IconName, "listChecks" | "lightbulb" | "rocket">;

export interface ExperienceSection {
  id: string;
  title: string;
  icon: ExperienceSectionIcon;
  items: string[];
  /** `full` spans both columns on wide screens. */
  span: "full" | "half";
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  employmentType: string;
  /** Optional, left out when the role has no fixed work mode. */
  workMode?: string;
  defaultOpen?: boolean;
  /** Optional links shown under the role, for example the product website or a case study. */
  links?: LinkItem[];
  sections: ExperienceSection[];
}

export interface CareerContent {
  title: string;
  subtitle: string;
  showLabel: string;
  hideLabel: string;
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
  viewAll?: LinkItem;
}

/* ---------- Footer ---------- */

export interface FooterContent {
  brandName: string;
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
