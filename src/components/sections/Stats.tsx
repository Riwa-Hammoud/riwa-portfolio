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
              key={stat.path}
              className="reveal-item rounded-2xl border border-primary/30 bg-primary/10 px-5 py-4"
            >
              <p aria-hidden="true" className="font-mono text-xs text-accent-soft">
                {stat.path}
              </p>
              <p className="mt-3 font-display text-2xl font-semibold text-accent-soft lg:text-3xl">
                {stat.value}
              </p>
              <p className="font-medium text-foreground">{stat.label}</p>
              <p className="mt-2 text-sm text-muted">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
