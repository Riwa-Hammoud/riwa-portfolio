import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Stat, StatsProps } from "@/types";

/** A thin line with one dot per step, pinned to the foot of the card so all three line up. */
function Track({ steps }: { steps: Stat["track"] }) {
  return (
    <ol className="mt-auto flex">
      {steps.map((step) => (
        <li key={step.name} className="group flex-1 last:flex-none last:text-right">
          <span aria-hidden="true" className="flex h-2 items-center group-last:justify-end">
            <span className="size-2 shrink-0 rounded-full bg-accent-soft" />
            <span className="h-px flex-1 bg-primary/40 group-last:hidden" />
          </span>
          <span className="mt-3 block text-sm font-medium text-foreground">{step.name}</span>
          <span className="block min-h-4 text-xs text-muted">{step.note}</span>
        </li>
      ))}
    </ol>
  );
}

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
              <p className="mt-1 mb-8 text-sm text-muted">{stat.label}</p>
              <Track steps={stat.track} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
