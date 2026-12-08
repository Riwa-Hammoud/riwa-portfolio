import { cn } from "@/lib/cn";
import type { DraftNoticeProps } from "@/types";
import { Icon } from "./Icon";

/** Shown on pages whose text is mock content waiting for the author's real answers. */
export function DraftNotice({ className }: DraftNoticeProps) {
  return (
    <aside
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-card border border-accent/50 bg-accent/10 p-4 text-sm text-foreground",
        className,
      )}
    >
      <Icon name="lightbulb" className="mt-0.5 size-5 text-accent-soft" />
      <p>
        <strong className="font-semibold">Draft.</strong> Parts of this page are placeholder text
        that will be replaced with the full write-up. This page is hidden from search engines until
        then.
      </p>
    </aside>
  );
}
