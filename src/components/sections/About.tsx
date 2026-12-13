import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { textLinkClasses } from "@/components/ui/button-variants";
import { cn } from "@/lib/cn";
import type { AboutProps } from "@/types";
import { MascotGreeting } from "./MascotGreeting";

export function About({ content, site }: AboutProps) {
  const { statement, story, contactLabel } = content;
  /* The address is written out beside the button, so the email icon would repeat it. */
  const profiles = site.socialLinks.filter((link) => link.platform !== "email");

  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container
        size="content"
        className="grid items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16"
      >
        <div className="reveal-item mx-auto w-44 md:w-full md:max-w-xs">
          <MascotGreeting />
        </div>

        <div className="reveal-item flex flex-col items-start gap-5">
          <h2 id="about-heading" className="text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
            {statement.map((segment) => (
              <span key={segment.text} className={segment.highlight ? "text-accent-soft" : undefined}>
                {segment.text}
              </span>
            ))}
          </h2>

          {story.map((paragraph) => (
            <p key={paragraph} className="max-w-[40rem] leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={site.emailHref} variant="secondary">
              <Icon name="email" />
              {contactLabel}
            </ButtonLink>
            <a href={site.emailHref} className={cn(textLinkClasses, "text-sm text-muted")}>
              {site.email}
            </a>
            <SocialLinks links={profiles} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
