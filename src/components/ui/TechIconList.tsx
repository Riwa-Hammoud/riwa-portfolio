import { cn } from "@/lib/cn";
import { MONOCHROME_TECH, TECH_LABELS } from "@/lib/tech";
import type { TechIconListProps } from "@/types";
import { Icon } from "./Icon";

export function TechIconList({ items, className }: TechIconListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label="Technologies" className={cn("flex items-center gap-3", className)}>
      {items.map((tech) => (
        <li key={tech} title={TECH_LABELS[tech]} className="flex">
          <Icon name={tech} className={cn("size-6", MONOCHROME_TECH.has(tech) && "text-muted")} />
          <span className="sr-only">{TECH_LABELS[tech]}</span>
        </li>
      ))}
    </ul>
  );
}
