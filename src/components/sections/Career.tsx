import { cn } from "@/lib/cn";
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

        <ol>
          {experiences.map((experience, index) => {
            const isLast = index === experiences.length - 1;
            return (
              <li
                key={experience.id}
                className={cn("reveal-item relative pl-8 md:pl-10", !isLast && "pb-4")}
              >
                {!isLast ? (
                  <span aria-hidden className="absolute top-[37px] -bottom-[26px] left-[5px] w-px bg-blue/30" />
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-[26px] left-0 size-[11px] rounded-full border-2 border-blue",
                    index === 0 ? "bg-blue" : "bg-background",
                  )}
                />
                <ExperienceCard experience={experience} showLabel={showLabel} hideLabel={hideLabel} />
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
