import { cn } from "@/lib/cn";
import { CheckList } from "@/components/ui/CheckList";
import { Icon } from "@/components/ui/Icon";
import type { ExperienceDetailsProps } from "@/types";

export function ExperienceDetails({ sections }: ExperienceDetailsProps) {
  return (
    <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      {sections.map((section) => (
        <section
          key={section.id}
          aria-label={section.title}
          className={cn("flex flex-col gap-2", section.span === "full" && "md:col-span-2")}
        >
          <h4 className="flex items-center gap-1.5 font-sans text-xs font-medium tracking-wide text-accent-soft uppercase">
            <Icon name={section.icon} className="size-[15px]" />
            {section.title}
          </h4>
          <CheckList items={section.items} />
        </section>
      ))}
    </div>
  );
}
