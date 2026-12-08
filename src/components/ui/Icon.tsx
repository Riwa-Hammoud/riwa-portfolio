import { cn } from "@/lib/cn";
import { ICON_CLASSES } from "@/lib/icons";
import type { IconProps } from "@/types";

/** Decorative Iconify icon. Give the surrounding control an accessible name. */
export function Icon({ name, className }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0", ICON_CLASSES[name], className)}
    />
  );
}
