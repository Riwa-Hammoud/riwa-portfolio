import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { AboutProps } from "@/types";

export function About({ content, site }: AboutProps) {
  const { title, lead, intro, chapters, contactLabel } = content;
  /* The button already sends an email, so the email icon would repeat it. */
  const profiles = site.socialLinks.filter((link) => link.platform !== "email");

  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container
        size="content"
        className="grid items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20"
      >
        <div className="reveal-item mx-auto w-44 md:w-full md:max-w-xs">
          <Image
            src="/images/robot/standing.webp"
            alt=""
            width={527}
            height={906}
            unoptimized
            className="h-auto w-full"
          />
        </div>

        <div className="reveal-item">
          <h2
            id="about-heading"
            className="text-sm font-semibold tracking-[0.28em] text-accent-soft uppercase"
          >
            {title}
          </h2>
          <p className="mt-4 text-3xl leading-tight font-semibold text-balance text-foreground lg:text-5xl">
            {lead}
          </p>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-foreground/85">{intro}</p>

          <dl className="mt-8 border-t border-border">
            {chapters.map((chapter) => (
              <div
                key={chapter.title}
                className="grid gap-1 border-b border-border py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="font-medium text-foreground">{chapter.title}</dt>
                <dd className="text-sm leading-relaxed text-muted">{chapter.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={site.emailHref} variant="secondary">
              <Icon name="email" />
              {contactLabel}
            </ButtonLink>
            <SocialLinks links={profiles} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
