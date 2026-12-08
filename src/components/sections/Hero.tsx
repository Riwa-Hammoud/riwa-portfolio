import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { HeroProps } from "@/types";
import { HeroVisual } from "./HeroVisual";

export function Hero({ content, site, orbit }: HeroProps) {
  const { greeting, name, titleLines, subtitle, command, cvLabel, portrait } = content;

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-glow-hero [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
      />

      <Container
        size="wide"
        className="relative grid items-end gap-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-6 lg:pt-8"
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
                <p className="font-display text-xl text-foreground-strong capitalize">{subtitle}</p>
              </div>
            </div>

            <p
              className="enter font-mono text-sm text-balance text-accent-soft xl:text-base"
              style={{ "--enter-delay": "160ms" } as CSSProperties}
            >
              {command}
            </p>
          </div>

          <div
            className="enter flex flex-wrap items-center gap-4"
            style={{ "--enter-delay": "240ms" } as CSSProperties}
          >
            <ButtonLink href={site.cvHref} download size="md">
              {cvLabel}
            </ButtonLink>
            <SocialLinks links={site.socialLinks} />
          </div>
        </div>

        <HeroVisual portrait={portrait} orbit={orbit} />
      </Container>
    </section>
  );
}
