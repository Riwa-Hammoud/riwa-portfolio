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
              className="reveal-item flex flex-col rounded-card border border-border bg-card p-5"
            >
              <p className="font-display text-3xl leading-tight font-semibold text-foreground md:text-2xl lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 mb-5 text-sm font-medium text-accent-soft">{stat.label}</p>
              {/* Pinned to the foot so the three dividers line up. */}
              <p className="mt-auto border-t border-border pt-4 text-sm text-muted">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
