import type { ReactNode } from "react";
import type {
  AboutContent,
  BlogsContent,
  CareerContent,
  Experience,
  FooterContent,
  HeroContent,
  ImageAsset,
  LinkItem,
  NavItem,
  BlogPost,
  Project,
  ProjectsContent,
  SiteConfig,
  StatsContent,
} from "./content";

export interface NavbarProps {
  items: NavItem[];
  cta: LinkItem;
}

export interface MobileMenuProps {
  items: NavItem[];
  cta: LinkItem;
}

export interface HeroProps {
  content: HeroContent;
  site: SiteConfig;
}

export interface HeroVisualProps {
  portrait: ImageAsset;
}

export interface StatsProps {
  content: StatsContent;
}

export interface AboutProps {
  content: AboutContent;
  stats: StatsContent;
  site: SiteConfig;
}

export interface CareerProps {
  content: CareerContent;
}

export interface ExperienceRoleProps {
  experience: Experience;
  /** Show the role's own dates, needed when its organization lists several roles. */
  showPeriod: boolean;
}

export interface ProjectsProps {
  content: ProjectsContent;
}

export interface BlogsProps {
  content: BlogsContent;
}

export interface FooterProps {
  site: SiteConfig;
  content: FooterContent;
  navItems: NavItem[];
}

export interface ProjectDetailProps {
  project: Project;
}

export interface BlogPostViewProps {
  post: BlogPost;
}

export interface TimelineProps {
  className?: string;
  children: ReactNode;
}
