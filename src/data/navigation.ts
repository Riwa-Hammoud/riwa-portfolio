import type { LinkItem, NavItem } from "@/types";
import { siteConfig } from "./site";

export const navItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#career" },
  { label: "Projects", href: "/#projects" },
  { label: "Notes", href: "/#notes" },
];

export const navCta: LinkItem = {
  label: "Say Hello",
  href: siteConfig.emailHref,
};
