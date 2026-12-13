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
          className="reveal-item flex flex-col gap-2 rounded-2xl border border-white/8 bg-white/[0.025] px-6 py-8"
        >
          <p className="font-display text-3xl leading-tight font-semibold text-foreground md:text-xl lg:text-2xl xl:text-4xl">
            {stat.value}
          </p>
          <p className="text-sm text-muted">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}
