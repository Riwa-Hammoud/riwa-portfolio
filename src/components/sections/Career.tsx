import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CareerProps, Experience } from "@/types";
import { Timeline } from "./Timeline";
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
          className="reveal-item"
        />

        <Timeline className="mx-auto max-w-[58rem]">
          {Object.entries(groups).map(([name, roles], index, all) => {
            const isLast = index === all.length - 1;
            return (
              <li
                key={name}
                className={cn(
                  "reveal-item relative grid gap-6 pl-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:pl-12",
                  !isLast && "pb-10 md:pb-16",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-2.5 left-0 size-[11px] rounded-full border-2 border-blue/30 bg-background transition-colors duration-300 ease-smooth data-reached:border-blue",
                    "data-active:bg-blue",
                  )}
                  data-timeline-marker
                />

                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">{name}</h3>
                  <p className="mt-1 text-sm text-muted">{organizations[name]?.period}</p>
                  <p className="text-sm text-muted">{organizations[name]?.location}</p>
                </div>

                <ul className="flex flex-col gap-10 md:gap-12">
                  {roles.map((experience, roleIndex) => (
                    <li key={experience.id} className="relative">
                      {roleIndex > 0 ? (
                        <span
                          aria-hidden
                          data-timeline-marker
                          className="absolute top-2.5 left-[calc(1px-1.5rem)] size-[9px] rounded-full border-2 border-accent-soft/30 bg-background transition-colors duration-300 ease-smooth data-reached:border-accent-soft data-active:bg-accent-soft md:left-[calc(1px-18rem)]"
                        />
                      ) : null}
                      <ExperienceRole experience={experience} showPeriod={roles.length > 1} />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </Timeline>
      </Container>
    </Section>
  );
}
