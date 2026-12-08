import { cn } from "@/lib/cn";
import type { ContainerProps, ContainerSize } from "@/types";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  wide: "container-wide",
  content: "container-content",
  cards: "container-cards",
  narrow: "container-narrow",
};

/** Centers content to one of the design's width tokens with fluid side gutters. */
export function Container({ size = "content", className, ...props }: ContainerProps) {
  return <div className={cn(SIZE_CLASSES[size], className)} {...props} />;
}
