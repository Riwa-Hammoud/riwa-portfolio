import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { StatsProps } from "@/types";

export function Stats({ content }: StatsProps) {
  const { label, items } = content;

  return (
    <Section aria-label={label}>
      <Container size="content">
        <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
          {items.map((stat) => (
            <li
              key={stat.value}
              className="reveal-item rounded-card border border-border bg-card p-5"
            >
              <p className="font-display text-2xl font-semibold text-accent-soft lg:text-3xl">
                {stat.value}
              </p>
              <p className="font-medium text-foreground">{stat.label}</p>
              <p className="mt-3 text-sm text-muted">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
