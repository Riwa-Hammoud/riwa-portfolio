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
    <article className="max-w-[68ch]">
      <h4 className="font-display text-xl font-semibold text-foreground">{role}</h4>
      {meta ? <p className="mt-1 text-sm text-muted">{meta}</p> : null}

      <p className="mt-4 text-lg leading-relaxed text-foreground">{summary}</p>

      <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 leading-relaxed text-foreground/75 marker:text-muted/60">
        {highlights.map(({ label, text }) => (
          <li key={text}>
            {label ? <span className="font-semibold text-foreground">{label}: </span> : null}
            {text}
          </li>
        ))}
      </ul>

      <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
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
          className={cn(textLinkClasses, "mt-3 min-h-11 text-sm font-medium text-blue")}
        >
          {link.label}
          <Icon name="arrowRight" className={arrowNudge.right} />
        </AppLink>
      ) : null}
    </article>
  );
}
