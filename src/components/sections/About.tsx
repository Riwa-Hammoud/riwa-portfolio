import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { AboutProps } from "@/types";

export function About({ content }: AboutProps) {
  const { statement, stats } = content;

  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container size="content" className="flex flex-col items-center gap-10">
        <h2
          id="about-heading"
          className="reveal-item max-w-5xl text-center text-statement font-semibold text-foreground"
        >
          {statement.map((segment) => (
            <span key={segment.text} className={segment.highlight ? "text-accent-soft" : undefined}>
              {segment.text}
            </span>
          ))}
        </h2>

        <ul className="grid w-full gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <Card
              key={stat.value}
              as="li"
              glow="center"
              className="reveal-item flex min-h-[9.375rem] flex-col items-center justify-center gap-2 px-4 py-6 text-center"
            >
              <p className="font-display text-stat font-semibold text-foreground">{stat.value}</p>
              <p className="text-lg text-muted sm:text-xl">{stat.label}</p>
            </Card>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
