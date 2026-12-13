import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { AboutProps } from "@/types";
import { MascotGreeting } from "./MascotGreeting";

export function About({ content, site }: AboutProps) {
  const { title, lead, story, contactLabel } = content;
  /* The button already sends an email, so the email icon would repeat it. */
  const profiles = site.socialLinks.filter((link) => link.platform !== "email");

  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container size="content" className="flex flex-col gap-10">
        <h2
          id="about-heading"
          className="reveal-item text-center text-sm font-semibold tracking-[0.28em] text-accent-soft uppercase"
        >
          {title}
        </h2>

        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="reveal-item mx-auto w-44 md:w-full md:max-w-xs">
            <MascotGreeting />
          </div>

          <div className="reveal-item flex flex-col items-start gap-5">
            <p className="text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
              {lead}
            </p>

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
              <SocialLinks links={profiles} />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
