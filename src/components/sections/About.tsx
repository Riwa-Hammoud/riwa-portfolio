import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { AboutProps } from "@/types";
import { Stats } from "./Stats";

export function About({ content, stats, site }: AboutProps) {
  const { title, lead, story, contactLabel } = content;
  /* The button already sends an email, so the email icon would repeat it. */
  const profiles = site.socialLinks.filter((link) => link.platform !== "email");

  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container
        size="content"
        className="grid items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-end lg:gap-20"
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
          <p className="mt-3 text-2xl leading-tight font-semibold text-balance text-foreground lg:text-4xl">
            {lead}
          </p>
          <div className="mt-5 flex max-w-[38rem] flex-col gap-4.5 leading-relaxed text-muted md:mt-6 md:gap-5 lg:mt-8">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-10">
            <ButtonLink href={site.emailHref}>
              <Icon name="email" />
              {contactLabel}
            </ButtonLink>
            <SocialLinks links={profiles} />
          </div>
        </div>
      </Container>

      <Container size="content" className="mt-8 md:mt-12">
        <Stats content={stats} />
      </Container>
    </Section>
  );
}
