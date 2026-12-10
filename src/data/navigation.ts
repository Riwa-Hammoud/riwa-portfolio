import type { LinkItem, NavItem } from "@/types";
import { siteConfig } from "./site";

export const navItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "My Career", href: "/#career" },
  { label: "My Projects", href: "/#projects" },
  { label: "Blogs", href: "/#blogs" },
];

export const navCta: LinkItem = {
  label: "Say Hello",
  href: siteConfig.emailHref,
};
