import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { StatsProps } from "@/types";

export function Stats({ content }: StatsProps) {
  const { label, items } = content;

  return (
    <Section aria-label={label}>
      <Container size="content">
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {items.map((stat) => (
            <li
              key={stat.value}
              /* The same glass as the navbar. */
              className="reveal-item flex flex-col items-center justify-center gap-2 rounded-2xl border border-glass-border bg-glass px-4 py-12 text-center shadow-glass backdrop-blur-xl backdrop-saturate-150"
            >
              <p className="font-display text-3xl leading-tight font-semibold text-foreground md:text-2xl lg:text-4xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
