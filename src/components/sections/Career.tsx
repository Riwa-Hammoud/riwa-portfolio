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

        <ol className="mx-auto max-w-[58rem]">
          {Object.entries(groups).map(([name, roles], index, all) => (
            <li
              key={name}
              className="reveal-item relative grid gap-6 py-10 pl-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:py-14 md:pl-12"
            >
              {index > 0 ? (
                <span aria-hidden className="absolute top-0 left-[5px] h-[55px] w-px bg-blue/30 md:h-[79px]" />
              ) : null}
              {index < all.length - 1 ? (
                <span aria-hidden className="absolute top-[55px] bottom-0 left-[5px] w-px bg-blue/30 md:top-[79px]" />
              ) : null}
              <span
                aria-hidden
                className={cn(
                  "absolute top-[50px] left-0 size-[11px] rounded-full border-2 border-blue md:top-[74px]",
                  index === 0 ? "bg-blue" : "bg-background",
                )}
              />
              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground">{name}</h3>
                <p className="mt-1 text-sm text-muted">{organizations[name]?.period}</p>
                <p className="text-sm text-muted">{organizations[name]?.location}</p>
              </div>

              <ul className="flex flex-col gap-12">
                {roles.map((experience) => (
                  <li key={experience.id}>
                    <ExperienceRole experience={experience} showPeriod={roles.length > 1} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
