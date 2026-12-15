import { cn } from "@/lib/cn";
import { TECH_LABELS } from "@/lib/tech";
import type { TechChipListProps } from "@/types";

/** Technology names as quiet rounded chips, the same style as the Experience section. */
export function TechChipList({ items, className }: TechChipListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label="Technologies" className={cn("flex flex-wrap gap-2", className)}>
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-foreground/80"
        >
          {TECH_LABELS[tech]}
        </li>
      ))}
    </ul>
  );
}
