import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { HeroProps } from "@/types";
import { HeroVisual } from "./HeroVisual";

export function Hero({ content, site }: HeroProps) {
  const { greeting, name, titleLines, subtitle, tagline, workCta, cvLabel, portrait } = content;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden lg:flex lg:min-h-[calc(100svh-5rem-1px)]"
    >
      <Container
        size="wide"
        className="relative grid items-end gap-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:gap-6 lg:pt-8 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
      >
        <div className="flex flex-col gap-8 lg:gap-10 lg:self-center lg:pb-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <p className="enter font-display font-semibold text-lavender">
                <span className="text-lg">{greeting} </span>
                <span className="text-2xl font-medium text-accent">{name}</span>
              </p>

              <div
                className="enter flex flex-col gap-4"
                style={{ "--enter-delay": "80ms" } as CSSProperties}
              >
                <h1 id="hero-heading" className="text-display font-semibold text-foreground">
                  <span className="sr-only">{name}, </span>
                  {titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="font-display text-xl text-foreground-strong">{subtitle}</p>
              </div>
            </div>

            <p
              className="enter max-w-xl font-mono text-sm leading-6 text-muted xl:text-base"
              style={{ "--enter-delay": "160ms" } as CSSProperties}
            >
              <span aria-hidden="true" className="text-accent">
                ${" "}
              </span>
              {tagline}
            </p>
          </div>

          <div
            className="enter flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ "--enter-delay": "240ms" } as CSSProperties}
          >
            <ButtonLink href={workCta.href}>{workCta.label}</ButtonLink>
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
