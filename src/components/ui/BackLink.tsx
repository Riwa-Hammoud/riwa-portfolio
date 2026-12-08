import type { BackLinkProps } from "@/types";
import { AppLink } from "./AppLink";
import { Icon } from "./Icon";

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <AppLink
      href={href}
      className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-300 ease-smooth hover:text-foreground"
    >
      <Icon name="chevronLeft" className="size-4" />
      {children}
    </AppLink>
  );
}
