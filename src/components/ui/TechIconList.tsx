import { cn } from "@/lib/cn";
import { MONOCHROME_TECH, TECH_LABELS } from "@/lib/tech";
import type { TechIconListProps } from "@/types";
import { Icon } from "./Icon";

/**
 * Technology icons with a name tooltip on hover and keyboard focus. Each icon is focusable so the
 * label also appears on tap. Items sit above a card's stretched link so they can take hover.
 */
export function TechIconList({ items, className }: TechIconListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label="Technologies" className={cn("flex flex-wrap items-center gap-3", className)}>
      {items.map((tech) => (
        <li
          key={tech}
          tabIndex={0}
          className="group/tip relative z-10 flex rounded-md outline-offset-4"
        >
          <Icon name={tech} className={cn("size-6", MONOCHROME_TECH.has(tech) && "text-muted")} />
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-0 mb-2 rounded-md border border-border bg-background px-2 py-1 text-xs whitespace-nowrap text-foreground opacity-0 transition-opacity duration-200 ease-smooth group-focus-visible/tip:opacity-100 group-hover/tip:opacity-100"
          >
            {TECH_LABELS[tech]}
          </span>
        </li>
      ))}
    </ul>
  );
}
