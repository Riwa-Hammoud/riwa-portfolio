import type { CalloutProps } from "@/types";

/** One point worth stopping on, such as a trade-off or a lesson. */
export function Callout({ label, text }: CalloutProps) {
  return (
    <aside className="flex flex-col gap-1 rounded-r-xl border-l-2 border-accent-soft/60 bg-white/4 py-3 pr-4 pl-4">
      <p className="text-sm font-semibold text-accent-soft">{label}</p>
      <p className="text-base leading-7 text-foreground">{text}</p>
    </aside>
  );
}
