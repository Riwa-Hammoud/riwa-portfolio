import { cn } from "@/lib/cn";
import type { IconLinkProps } from "@/types";
import { AppLink } from "./AppLink";
import { iconButtonClasses } from "./button-variants";

/** Round outlined link that holds a single icon. */
export function IconLink({ label, className, children, ...props }: IconLinkProps) {
  return (
    <AppLink aria-label={label} className={cn(iconButtonClasses, className)} {...props}>
      {children}
    </AppLink>
  );
}
