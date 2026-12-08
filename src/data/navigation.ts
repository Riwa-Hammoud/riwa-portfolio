import type { LinkItem, NavItem } from "@/types";
import { LINKEDIN_URL } from "./site";

export const navItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "My Career", href: "/#career" },
  { label: "My Projects", href: "/#projects" },
  { label: "Blogs", href: "/#blogs" },
];

export const navCta: LinkItem = {
  label: "Let's Connect",
  href: LINKEDIN_URL,
};
