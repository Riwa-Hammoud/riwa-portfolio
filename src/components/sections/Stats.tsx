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
          className="reveal-item relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--blue)_75%,transparent)_30%,color-mix(in_srgb,var(--blue)_75%,transparent)_70%,transparent)] flex flex-col gap-2 rounded-2xl border border-white/8 bg-linear-to-b from-[#1c1b24] to-[#121217] px-6 py-8 shadow-[inset_0_1px_0_rgb(255_255_255/0.09),0_16px_32px_-16px_rgb(0_0_0/0.8)]"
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
