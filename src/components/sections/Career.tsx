import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CareerProps, Experience } from "@/types";
import { ExperienceRole } from "./ExperienceRole";

export function Career({ content }: CareerProps) {
  const { title, subtitle, organizations, experiences } = content;
  const groups = experiences.reduce<Record<string, Experience[]>>((result, experience) => {
    (result[experience.organization] ??= []).push(experience);
    return result;
  }, {});

  return (
    <Section id="career" aria-labelledby="career-heading">
      <Container size="content">
        <SectionHeading
          id="career-heading"
          title={title}
          subtitle={subtitle}
          className="reveal-item pb-8"
        />

        <ul className="border-b border-white/10">
          {Object.entries(groups).map(([name, roles]) => (
            <li
              key={name}
              className="reveal-item grid gap-6 border-t border-white/10 py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:py-16 lg:grid-cols-[16rem_minmax(0,1fr)]"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground">{name}</h3>
                <p className="mt-1 text-sm text-muted">{organizations[name]?.period}</p>
                <p className="text-sm text-muted">{organizations[name]?.location}</p>
              </div>

              <ul className="flex flex-col gap-14 md:gap-16">
                {roles.map((experience) => (
                  <li key={experience.id}>
                    <ExperienceRole experience={experience} showPeriod={roles.length > 1} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
