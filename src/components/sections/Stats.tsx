import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { StatsProps } from "@/types";

export function Stats({ content }: StatsProps) {
  const { label, items } = content;

  return (
    <Section aria-label={label}>
      <Container size="content">
        <ul className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {items.map((stat) => (
            <li key={stat.value} className="reveal-item flex items-center gap-3">
              <p className="font-display text-stat font-semibold text-foreground">{stat.value}</p>
              <p className="max-w-[6rem] text-sm leading-snug text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
