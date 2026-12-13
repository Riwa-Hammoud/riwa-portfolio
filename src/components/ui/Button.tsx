import { cn } from "@/lib/cn";
import type { ButtonLinkProps } from "@/types";
import { AppLink } from "./AppLink";
import { buttonVariants } from "./button-variants";

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <AppLink className={cn(buttonVariants({ variant }), className)} {...props} />;
}
