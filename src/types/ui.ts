import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { ContentBlock, CoverImage, SocialLink } from "./content";
import type { IconName, TechKey } from "./icons";

/* ---------- Layout ---------- */

export type ContainerSize = "wide" | "content" | "cards" | "narrow";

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

export type ButtonVariant = "primary" | "outline";
export type ButtonSize = "xs" | "sm" | "md";

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export type ButtonProps = ComponentPropsWithoutRef<"button"> & ButtonStyleProps;

export type AppLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

export type ButtonLinkProps = AppLinkProps & ButtonStyleProps;

export type IconLinkProps = Omit<AppLinkProps, "aria-label"> & {
  label: string;
};

export type SocialLinksVariant = "circle" | "plain";

export interface SocialLinksProps {
  links: SocialLink[];
  variant?: SocialLinksVariant;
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

export type CardGlow = "center" | "end" | "none";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "article" | "li";
  glow?: CardGlow;
};

export interface LogoProps {
  className?: string;
  priority?: boolean;
}

export interface TechIconListProps {
  items: TechKey[];
  className?: string;
}

export interface CheckListProps {
  items: string[];
  className?: string;
}

export interface MediaCardProps {
  title: string;
  description: string;
  image: CoverImage;
  href?: string;
  actionLabel: string;
  footer?: ReactNode;
  /** Wide horizontal layout, used for the lead card of an odd-sized grid. */
  featured?: boolean;
}

/* ---------- Providers ---------- */

export interface ThemeProviderProps {
  children: ReactNode;
}

export interface RevealProps {
  children: ReactNode;
  className?: string;
}

export interface JsonLdProps {
  data: Record<string, unknown>;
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
