import { cn } from "@/lib/cn";
import type { CheckListProps } from "@/types";
import { Icon } from "./Icon";

export function CheckList({ items, className }: CheckListProps) {
  return (
    <ul className={cn("flex flex-col gap-1.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-detail text-muted">
          <Icon name="check" className="mt-[3px] size-3" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
