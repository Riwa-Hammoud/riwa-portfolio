import { cn } from "@/lib/cn";
import type { SocialLinksProps } from "@/types";
import { Icon } from "./Icon";
import { IconLink } from "./IconLink";

export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {links.map((link) => (
        <li key={link.platform}>
          <IconLink href={link.href} label={link.label}>
            <Icon name={link.platform} className="size-5" />
          </IconLink>
        </li>
      ))}
    </ul>
  );
}
