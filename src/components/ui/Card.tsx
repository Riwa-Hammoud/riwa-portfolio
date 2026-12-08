import type { ElementType } from "react";
import { cn } from "@/lib/cn";
import type { CardProps } from "@/types";

/** Translucent bordered surface with an optional purple glow along the top edge. */
export function Card({ as = "div", glow = "none", className, ...props }: CardProps) {
  const Component = as as ElementType;

  return (
    <Component
      className={cn(
        "relative overflow-hidden rounded-card border border-border bg-card",
        glow === "center" && "bg-glow-center",
        glow === "end" && "bg-glow-end",
        className,
      )}
      {...props}
    />
  );
}
