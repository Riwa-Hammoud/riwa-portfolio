import { cn } from "@/lib/cn";
import type { SectionHeadingProps } from "@/types";

export function SectionHeading({ id, title, subtitle, className }: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col items-center gap-2 pb-8 text-center md:pb-12", className)}>
      <h2 id={id} className="text-heading font-semibold text-foreground">
        {title}
      </h2>
      {subtitle ? <p className="text-lg text-lavender">{subtitle}</p> : null}
    </header>
  );
}
