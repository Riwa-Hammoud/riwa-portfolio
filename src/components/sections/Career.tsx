import { cn } from "@/lib/cn";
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

        <ol className="mx-auto max-w-[64rem]">
          {Object.entries(groups).map(([name, roles], index, all) => {
            const isCurrent = index === 0;
            const isLast = index === all.length - 1;
            return (
              <li
                key={name}
                className={cn(
                  "reveal-item relative pl-8 md:pl-12",
                  !isLast && "pb-16 md:pb-20",
                )}
              >
                {!isLast ? (
                  <span aria-hidden className="absolute top-4 bottom-0 left-[5px] w-px bg-white/15" />
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-[11px] left-0 size-[11px] rounded-full border-2 border-blue",
                    isCurrent ? "bg-blue" : "bg-background",
                  )}
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-display text-2xl font-semibold text-foreground">{name}</h3>
                  <p className="text-sm text-muted">
                    {organizations[name]?.period} · {organizations[name]?.location}
                  </p>
                </div>

                <ul className="mt-8 flex flex-col gap-12 md:gap-14">
                  {roles.map((experience) => (
                    <li key={experience.id}>
                      <ExperienceRole experience={experience} showPeriod={roles.length > 1} />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
