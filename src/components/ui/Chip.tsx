import type { TagProps } from "@/types";

/** Small static topic label. Not a button, so it has no hover. */
export function Chip({ children }: TagProps) {
  return (
    <span className="inline-flex h-7 items-center rounded-full border border-border bg-surface px-3 text-xs text-muted">
      {children}
    </span>
  );
}
