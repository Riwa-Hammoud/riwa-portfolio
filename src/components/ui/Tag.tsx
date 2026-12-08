import { cn } from "@/lib/cn";
import type { TagProps } from "@/types";

/** Pill used in the engineering principles marquee. */
export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "relative flex h-[3.125rem] items-center overflow-hidden rounded-2xl border border-border bg-card bg-glow-end px-6 text-xs whitespace-nowrap text-foreground capitalize",
        className,
      )}
    >
      {children}
    </span>
  );
}
