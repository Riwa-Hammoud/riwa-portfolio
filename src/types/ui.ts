import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { ContentBlock, CoverImage, DecisionItem, FlowNode, SocialLink } from "./content";
import type { IconName, TechKey } from "./icons";

/* ---------- Layout ---------- */

export type ContainerSize = "wide" | "content" | "narrow";

export type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  size?: ContainerSize;
};

export type SectionProps = ComponentPropsWithoutRef<"section">;

export interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/* ---------- Actions ---------- */

export type ButtonVariant = "primary" | "secondary";

export interface ButtonStyleProps {
  variant?: ButtonVariant;
}

export type AppLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

export type HomeLinkProps = Omit<AppLinkProps, "href">;

export type ButtonLinkProps = AppLinkProps & ButtonStyleProps;

export type IconLinkProps = Omit<AppLinkProps, "aria-label"> & {
  label: string;
};

export interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

/* ---------- Display ---------- */

export interface IconProps {
  name: IconName;
  className?: string;
}

export interface TagProps {
  children: ReactNode;
  className?: string;
}

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "article" | "li";
};

export interface LogoProps {
  className?: string;
}

export interface TechChipListProps {
  items: TechKey[];
  className?: string;
}

export interface MediaCardProps {
  title: string;
  /** Small line above the title, such as the role. */
  eyebrow?: string;
  description: string;
  highlights?: string[];
  image: CoverImage;
  href?: string;
  actionLabel: string;
  footer?: ReactNode;
  /** Wide horizontal layout, used for the lead card of an odd-sized grid. */
  featured?: boolean;
}

/* ---------- Providers ---------- */

export interface RevealProps {
  children: ReactNode;
  className?: string;
}

export interface JsonLdProps {
  data: Record<string, unknown>;
}

export interface FlowDiagramProps {
  label: string;
  caption: string;
  stages: FlowNode[][];
}

export interface DataTableProps {
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface DecisionListProps {
  items: DecisionItem[];
}

export interface StatGridProps {
  items: { value: string; label: string }[];
}

export interface CalloutProps {
  label: string;
  text: string;
}

export interface FigureProps {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface TableOfContentsProps {
  items: { id: string; title: string }[];
}

export interface ContentBlocksProps {
  blocks: ContentBlock[];
  className?: string;
}

export interface PageShellProps {
  children: ReactNode;
  mainClassName?: string;
}

export interface BackLinkProps {
  href: string;
  children: ReactNode;
}

export interface DraftNoticeProps {
  className?: string;
}

export interface DropdownItem {
  key: string;
  label: string;
  href: string;
  /** The item for the page or section the reader is on. */
  current?: boolean;
}

export interface DropdownProps {
  /** Text on the trigger button. */
  label: string;
  /** Names the menu for screen readers, for example "Switch project". */
  menuLabel: string;
  items: DropdownItem[];
  className?: string;
}

export interface CaseStudyBreadcrumbProps {
  project: { title: string };
  /** Every case study, with the current one marked. */
  projects: { key: string; label: string; href: string; current: boolean }[];
  sections: { id: string; title: string }[];
  /** Id of the inline table of contents, or null when the page has none. */
  tocId: string | null;
}
