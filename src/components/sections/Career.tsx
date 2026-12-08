import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CareerProps } from "@/types";
import { ExperienceCard } from "./ExperienceCard";

export function Career({ content }: CareerProps) {
  const { title, subtitle, showLabel, hideLabel, experiences } = content;

  return (
    <Section id="career" aria-labelledby="career-heading">
      <Container size="narrow" className="flex flex-col gap-8">
        <SectionHeading
          id="career-heading"
          title={title}
          subtitle={subtitle}
          className="reveal-item"
        />

        <ul className="flex flex-col gap-4">
          {experiences.map((experience) => (
            <li key={experience.id} className="reveal-item">
              <ExperienceCard experience={experience} showLabel={showLabel} hideLabel={hideLabel} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
