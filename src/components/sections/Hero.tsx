import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { HeroProps } from "@/types";
import { HeroVisual } from "./HeroVisual";

export function Hero({ content, site }: HeroProps) {
  const { greeting, name, titleLines, subtitle, tagline, workCta, cvLabel, portrait } = content;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden lg:flex lg:min-h-[calc(100svh-5rem)]"
    >
      <Container
        size="wide"
        className="relative grid items-end gap-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:gap-6 lg:pt-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
      >
        <div className="flex flex-col lg:self-center lg:pb-[10svh]">
          {/* One level per size: headline, then subtitle, then supporting text. */}
          <p className="enter text-lg text-muted">
            {greeting} <span className="font-semibold text-foreground">{name}</span>
          </p>

          <h1
            id="hero-heading"
            className="enter mt-3 text-[clamp(3rem,min(6vw,11svh),5.5rem)] leading-[0.98] font-bold tracking-[-0.03em] text-foreground"
            style={{ "--enter-delay": "80ms" } as CSSProperties}
          >
            <span className="sr-only">{name}, </span>
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p
            className="enter mt-5 font-display text-xl font-medium text-foreground lg:text-2xl"
            style={{ "--enter-delay": "120ms" } as CSSProperties}
          >
            {subtitle}
          </p>

          <p
            className="enter mt-4 flex max-w-[30rem] gap-[1ch] font-mono text-[0.9375rem] leading-7 text-muted"
            style={{ "--enter-delay": "160ms" } as CSSProperties}
          >
            <span aria-hidden="true" className="text-accent">
              $
            </span>
            <span className="text-balance">{tagline}</span>
          </p>

          <div
            className="enter mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ "--enter-delay": "240ms" } as CSSProperties}
          >
            <ButtonLink href={workCta.href} className="group">
              {workCta.label}
              <Icon
                name="arrowRight"
                className="size-4 transition-transform duration-300 ease-smooth motion-safe:group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href={site.cvHref} download variant="outline">
              {cvLabel}
            </ButtonLink>
          </div>
        </div>

        <HeroVisual portrait={portrait} />
      </Container>
    </section>
  );
}
