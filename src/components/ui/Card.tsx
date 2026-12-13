import type { ElementType } from "react";
import { cn } from "@/lib/cn";
import type { CardProps } from "@/types";

/** Translucent bordered surface. */
export function Card({ as = "div", className, ...props }: CardProps) {
  const Component = as as ElementType;

  return (
    <Component
      className={cn(
        "relative overflow-hidden rounded-card border border-border bg-card",
        className,
      )}
      {...props}
    />
  );
}
