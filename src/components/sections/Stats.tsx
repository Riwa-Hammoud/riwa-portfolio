import type { StatsProps } from "@/types";

/** The quick facts that close the About section. */
export function Stats({ content }: StatsProps) {
  const { label, items } = content;

  return (
    <ul aria-label={label} className="grid gap-4 md:grid-cols-3 md:gap-6">
      {items.map((stat) => (
        <li
          key={stat.value}
          /* The same glass as the navbar. */
          className="reveal-item flex flex-col items-center justify-center gap-2 rounded-2xl border border-glass-border bg-glass px-4 py-8 text-center shadow-glass backdrop-blur-xl backdrop-saturate-150"
        >
          <p className="font-display text-3xl leading-tight font-semibold text-foreground md:text-xl lg:text-3xl xl:text-4xl">
            {stat.value}
          </p>
          <p className="text-sm text-muted">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}
