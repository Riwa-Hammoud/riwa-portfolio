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
      {/* Ambient light for the whole hero, reaching up behind the navbar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 bg-hero-wash"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 bg-stars"
      />
      <Container
        size="wide"
        className="relative grid items-end gap-6 pt-6 sm:gap-10 lg:grid-cols-2 lg:grid-rows-1 lg:gap-6 lg:pt-2 xl:grid-cols-[40rem_minmax(0,1fr)]"
      >
        <div className="relative z-10 flex flex-col px-2 sm:pr-0 sm:pl-[25px] lg:-mr-[33px] lg:ml-[33px] lg:self-center lg:pt-[7svh] lg:pl-0">
          <p className="enter text-base text-muted">
            {greeting} <span className="font-medium text-foreground">{name}</span>
          </p>

          <h1
            id="hero-heading"
            className="enter mt-3 text-[length:min(2.375rem,calc((100vw_-_3rem)/8.8))] leading-[1.1] font-semibold tracking-[-0.025em] text-foreground min-[640px]:text-[length:clamp(2.75rem,4.9vw,4.5rem)] sm:mt-4"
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
            className="enter mt-4 max-w-[34rem] text-lg leading-relaxed text-muted sm:mt-6 lg:text-xl"
            style={{ "--enter-delay": "160ms" } as CSSProperties}
          >
            {subtitle.map(({ text, highlight }) =>
              highlight ? (
                <strong key={text} className="font-medium text-foreground">
                  {text}
                </strong>
              ) : (
                text
              ),
            )}
          </p>

          <div
            className="enter mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            style={{ "--enter-delay": "240ms" } as CSSProperties}
          >
            <ButtonLink href={workCta.href} className="group">
              {workCta.label}
              <Icon
                name="arrowRight"
                className="size-4 transition-transform duration-300 ease-smooth motion-safe:group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href={site.cvHref} download variant="ghost" data-robot-celebrate>
              {cvLabel}
            </ButtonLink>
          </div>
        </div>

        <HeroVisual portrait={portrait} />
      </Container>
    </section>
  );
}
