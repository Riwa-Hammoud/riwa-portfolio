import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { StatsProps } from "@/types";

export function Stats({ content }: StatsProps) {
  const { label, items } = content;

  return (
    <Section aria-label={label}>
      <Container size="content">
        {/* The last figure is the longest, so its card gets the extra width. */}
        <ul className="grid gap-4 md:grid-cols-[1fr_1fr_1.5fr]">
          {items.map((stat) => (
            <Card key={stat.label} as="li" className="reveal-item flex flex-col-reverse gap-2 p-6">
              <p className="font-display text-3xl font-semibold text-foreground md:text-2xl lg:text-4xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </Card>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
