import type { LinkItem, NavItem } from "@/types";
import { siteConfig } from "./site";

export const navItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#career" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/#blogs" },
];

export const navCta: LinkItem = {
  label: "Let's Connect",
  href: siteConfig.emailHref,
};
