import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { CareerProps, Experience } from "@/types";
import { ExperienceRole } from "./ExperienceRole";

export function Career({ content }: CareerProps) {
  const { title, organizations, experiences } = content;
  const groups = experiences.reduce<Record<string, Experience[]>>((result, experience) => {
    (result[experience.organization] ??= []).push(experience);
    return result;
  }, {});

  return (
    <Section id="career" aria-labelledby="career-heading">
      <Container size="content">
        <h2 id="career-heading" className="reveal-item pb-8 text-heading font-semibold text-foreground">
          {title}
        </h2>

        <ul className="border-b border-white/10">
          {Object.entries(groups).map(([name, roles]) => (
            <li key={name} className="reveal-item border-t border-white/10 py-8 md:py-12">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-2xl font-semibold text-foreground">{name}</h3>
                <p className="text-sm text-muted">
                  {[organizations[name]?.location, roles.length > 1 ? organizations[name]?.period : null]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>

              <ul className="mt-6 flex flex-col gap-10 md:mt-8 md:gap-12">
                {roles.map((experience) => (
                  <li key={experience.id}>
                    <ExperienceRole experience={experience} content={content} />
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
