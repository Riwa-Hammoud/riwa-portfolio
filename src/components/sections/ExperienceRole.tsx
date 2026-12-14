"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { AppLink } from "@/components/ui/AppLink";
import { arrowNudge, textLinkClasses } from "@/components/ui/button-variants";
import { Icon } from "@/components/ui/Icon";
import type { ExperienceRoleProps } from "@/types";

const listClasses =
  "flex max-w-[68ch] list-disc flex-col gap-2 pl-5 leading-relaxed text-muted marker:text-muted/60";

/** One role: dates on the left, what was done on the right. */
export function ExperienceRole({ experience, content }: ExperienceRoleProps) {
  const { role, period, employmentType, workMode, context, summary, links = [] } = experience;
  const { highlights, areas, details, tech } = experience;
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const hasHighlights = highlights.length > 0;
  const openLabel = hasHighlights ? content.showAllLabel : content.showLabel;
  const closeLabel = hasHighlights ? content.hideAllLabel : content.hideLabel;

  return (
    <article className="grid gap-2 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <p className="text-sm text-muted md:pt-1">{period}</p>

      <div>
        <h4 className="font-display text-xl font-semibold text-foreground">{role}</h4>
        <p className="mt-1 text-sm text-accent-soft">
          {[context, employmentType, workMode].filter(Boolean).join(" · ")}
        </p>

        {summary ? <p className="mt-4 max-w-[68ch] leading-relaxed text-foreground">{summary}</p> : null}

        {hasHighlights ? (
          <ul className={cn(listClasses, "mt-4")}>
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        {areas.length > 0 ? (
          <dl className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-x-10">
            {areas.map((area) => (
              <div key={area.title}>
                <dt className="font-medium text-foreground">{area.title}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{area.text}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {details.length > 0 ? (
          <div
            id={panelId}
            className={cn(
              "grid transition-[grid-template-rows,margin] duration-300 ease-smooth",
              isOpen ? (hasHighlights ? "mt-2 grid-rows-[1fr]" : "mt-4 grid-rows-[1fr]") : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden" inert={!isOpen}>
              <ul className={listClasses}>
                {details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li key={item} className="rounded-full bg-primary/15 px-3 py-1 text-sm text-accent-soft">
              {item}
            </li>
          ))}
        </ul>

        {details.length > 0 || links.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            {details.length > 0 ? (
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen((open) => !open)}
                className={cn(textLinkClasses, "min-h-11 text-sm font-medium text-accent-soft")}
              >
                {isOpen ? closeLabel : openLabel}
                <Icon name={isOpen ? "chevronUp" : "chevronDown"} className="size-4" />
              </button>
            ) : null}

            {links.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                className={cn(textLinkClasses, "min-h-11 text-sm font-medium text-muted")}
              >
                {link.label}
                <Icon
                  name={link.href.startsWith("/") ? "arrowRight" : "arrowUpRight"}
                  className={link.href.startsWith("/") ? arrowNudge.right : arrowNudge.upRight}
                />
              </AppLink>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
