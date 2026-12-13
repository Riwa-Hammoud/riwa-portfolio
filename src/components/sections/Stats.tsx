import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { StatsProps } from "@/types";

/** Tints the joining symbols (`+`, `&`) so each figure has one point of colour. */
function accentSymbols(value: string) {
  return value.split(/([+&])/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="text-accent-soft">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function Stats({ content }: StatsProps) {
  const { label, items } = content;

  return (
    <Section aria-label={label}>
      <Container size="content">
        <dl className="glow-outline reveal-item grid rounded-3xl bg-card/40 md:grid-cols-[1fr_1fr_1.5fr]">
          {items.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-3 border-border px-8 py-7 not-first:border-t md:not-first:border-t-0 md:not-first:border-l"
            >
              <dt className="flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-muted uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-accent-soft" />
                {stat.label}
              </dt>
              <dd className="font-display text-4xl font-semibold tracking-tight text-foreground lg:text-5xl">
                {accentSymbols(stat.value)}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
