import { cn } from "@/lib/cn";
import type { SocialLinksProps } from "@/types";
import { AppLink } from "./AppLink";
import { Icon } from "./Icon";
import { IconLink } from "./IconLink";

export function SocialLinks({ links, variant = "circle", className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {links.map((link) => (
        <li key={link.platform}>
          {variant === "circle" ? (
            <IconLink href={link.href} label={link.label}>
              <Icon name={link.platform} className="size-6" />
            </IconLink>
          ) : (
            <AppLink
              href={link.href}
              aria-label={link.label}
              className="inline-flex text-lavender transition-colors duration-300 ease-smooth hover:text-accent"
            >
              <Icon name={link.platform} className="size-6" />
            </AppLink>
          )}
        </li>
      ))}
    </ul>
  );
}
