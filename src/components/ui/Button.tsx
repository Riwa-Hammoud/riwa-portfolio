import { cn } from "@/lib/cn";
import type { ButtonLinkProps, ButtonProps } from "@/types";
import { AppLink } from "./AppLink";
import { buttonVariants } from "./button-variants";

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <AppLink className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
