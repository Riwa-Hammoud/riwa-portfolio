import { cn } from "@/lib/cn";
import type { BackLinkProps } from "@/types";
import { AppLink } from "./AppLink";
import { arrowNudge, textLinkClasses } from "./button-variants";
import { Icon } from "./Icon";

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <AppLink
      href={href}
      className={cn(textLinkClasses, "text-sm font-medium text-muted")}
    >
      <Icon name="chevronLeft" className={arrowNudge.left} />
      {children}
    </AppLink>
  );
}
