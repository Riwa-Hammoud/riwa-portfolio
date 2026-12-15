import { cn } from "@/lib/cn";
import { AppLink } from "@/components/ui/AppLink";
import { arrowNudge, textLinkClasses } from "@/components/ui/button-variants";
import { Icon } from "@/components/ui/Icon";
import type { ExperienceRoleProps } from "@/types";

/** One role: what it was, a few short highlights, the stack and at most one link. */
export function ExperienceRole({ experience, showPeriod }: ExperienceRoleProps) {
  const { role, period, context, summary, highlights, tech, link } = experience;
  const meta = [context, showPeriod ? period : null].filter(Boolean).join(" · ");

  return (
    <article className="grid gap-y-4 xl:grid-cols-[22rem_minmax(0,1fr)] xl:grid-rows-[auto_1fr] xl:gap-x-16">
      <div>
        <h4 className="font-display text-xl font-semibold text-foreground">{role}</h4>
        {meta ? <p className="mt-1 text-sm text-muted">{meta}</p> : null}
        <p className="mt-3 max-w-[62ch] leading-relaxed text-foreground">{summary}</p>
      </div>

      <ul className="flex max-w-[68ch] list-disc flex-col gap-3 pl-5 leading-relaxed text-foreground/75 marker:text-muted/60 xl:col-start-2 xl:row-span-2 xl:row-start-1">
        {highlights.map(({ label, text }) => (
          <li key={text}>
            {label ? <span className="font-semibold text-foreground">{label}: </span> : null}
            {text}
          </li>
        ))}
      </ul>

      <div className="xl:col-start-1">
        <ul aria-label="Technologies" className="mt-1 flex flex-wrap gap-2 xl:mt-0">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-white/10 bg-white/4 px-2.5 py-1 text-xs text-foreground/80"
            >
              {item}
            </li>
          ))}
        </ul>

        {link ? (
          <AppLink
            href={link.href}
            className={cn(textLinkClasses, "mt-3 min-h-11 text-sm font-medium text-accent")}
          >
            {link.label}
            <Icon name="arrowRight" className={arrowNudge.right} />
          </AppLink>
        ) : null}
      </div>
    </article>
  );
}
