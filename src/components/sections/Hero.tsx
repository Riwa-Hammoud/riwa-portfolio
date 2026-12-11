import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { HeroProps } from "@/types";
import { HeroVisual } from "./HeroVisual";

export function Hero({ content, site }: HeroProps) {
  const { greeting, name, titleLines, subtitle, workCta, cvLabel, portrait } = content;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip lg:flex lg:min-h-[calc(100svh-5rem)]"
    >
      <Container
        size="wide"
        className="relative grid items-end gap-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:gap-6 lg:pt-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
      >
        <div className="relative z-10 flex flex-col lg:self-center lg:pb-[4svh]">
          <p className="enter text-sm tracking-[0.14em] text-muted uppercase">
            {greeting} <span className="font-semibold">{name}</span>
          </p>

          <h1
            id="hero-heading"
            className="enter mt-4 text-[clamp(2.75rem,5.3vw,4.5rem)] leading-[1.1] font-bold tracking-[-0.025em] text-foreground"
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
            className="enter mt-6 max-w-[30rem] text-lg leading-relaxed text-muted lg:text-xl"
            style={{ "--enter-delay": "160ms" } as CSSProperties}
          >
            {subtitle}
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
            <ButtonLink href={site.cvHref} download variant="ghost">
              {cvLabel}
            </ButtonLink>
          </div>
        </div>

        <HeroVisual portrait={portrait} />
      </Container>
    </section>
  );
}
