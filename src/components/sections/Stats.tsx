import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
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
              key={stat.label}
              className="glow-outline reveal-item flex flex-col items-start gap-8 rounded-3xl bg-linear-to-b from-primary/12 to-card/40 to-70% p-6 lg:p-8"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-accent-soft">
                <Icon name={stat.icon} className="size-6" />
              </span>
              <p className="flex flex-col-reverse gap-1">
                <span className="font-display text-3xl font-semibold text-foreground md:text-2xl lg:text-4xl">
                  {stat.value}
                </span>
                <span className="text-sm text-muted">{stat.label}</span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
