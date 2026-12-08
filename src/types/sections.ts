import type {
  AboutContent,
  BlogsContent,
  CareerContent,
  Experience,
  ExperienceSection,
  FooterContent,
  HeroContent,
  ImageAsset,
  LinkItem,
  MarqueeContent,
  NavItem,
  OrbitConfig,
  OrbitItem,
  BlogPost,
  Project,
  ProjectsContent,
  SiteConfig,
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
  orbit: OrbitConfig;
}

export interface HeroVisualProps {
  portrait: ImageAsset;
  orbit: OrbitConfig;
}

export interface OrbitBadgeProps {
  item: OrbitItem;
  orbit: OrbitConfig;
}

export interface TagMarqueeProps {
  content: MarqueeContent;
}

export interface AboutProps {
  content: AboutContent;
}

export interface CareerProps {
  content: CareerContent;
}

export interface ExperienceCardProps {
  experience: Experience;
  showLabel: string;
  hideLabel: string;
}

export interface ExperienceDetailsProps {
  sections: ExperienceSection[];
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

export interface BlogIndexProps {
  content: BlogsContent;
}
