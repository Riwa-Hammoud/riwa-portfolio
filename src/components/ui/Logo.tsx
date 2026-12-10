import { cn } from "@/lib/cn";
import type { LogoProps } from "@/types";

/** Text wordmark, so it follows the theme colours and stays sharp at any size. */
export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn("font-display text-3xl font-bold tracking-tight text-foreground", className)}
    >
      Riwa<span className="text-accent">.</span>
    </span>
  );
}
