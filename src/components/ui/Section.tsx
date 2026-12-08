import { cn } from "@/lib/cn";
import type { SectionProps } from "@/types";

/** Semantic page section that leaves room for the sticky navbar when linked to. */
export function Section({ className, ...props }: SectionProps) {
  return <section className={cn("scroll-mt-20", className)} {...props} />;
}
