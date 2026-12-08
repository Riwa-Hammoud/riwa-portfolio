"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { AppLink } from "@/components/ui/AppLink";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { ExperienceCardProps } from "@/types";
import { ExperienceDetails } from "./ExperienceDetails";

/** One job. Cards with details expand and collapse; the first one starts open. */
export function ExperienceCard({ experience, showLabel, hideLabel }: ExperienceCardProps) {
  const { role, company, location, period, duration, employmentType, workMode, sections, links = [] } =
    experience;
  const hasDetails = sections.length > 0;
  const [isOpen, setIsOpen] = useState(Boolean(experience.defaultOpen) && hasDetails);
  const panelId = useId();

  return (
    <Card
      as="article"
      glow="end"
      className="p-6 transition-colors duration-300 ease-smooth hover:border-accent/50"
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-title font-semibold text-foreground">{role}</h3>
          <p className="text-sm text-muted">
            {company} • {location}
          </p>
        </div>

        <p className="text-sm text-muted">
          {[period, duration, employmentType, workMode].filter(Boolean).join(" • ")}
        </p>

        {links.length > 0 ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <AppLink
                  href={link.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent-soft transition-colors duration-300 ease-smooth hover:text-foreground"
                >
                  {link.label}
                  <Icon name="arrowUpRight" className="size-4" />
                </AppLink>
              </li>
            ))}
          </ul>
        ) : null}

        {hasDetails ? (
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => setIsOpen((open) => !open)}
            className="flex w-fit items-center gap-1 text-sm text-muted transition-colors duration-300 ease-smooth hover:text-foreground"
          >
            {isOpen ? hideLabel : showLabel}
            <Icon name={isOpen ? "chevronUp" : "chevronDown"} className="size-4" />
          </button>
        ) : null}
      </div>

      {hasDetails ? (
        <div
          id={panelId}
          className={cn(
            "grid transition-[grid-template-rows,margin] duration-300 ease-smooth",
            isOpen ? "mt-5 grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden" inert={!isOpen}>
            <ExperienceDetails sections={sections} />
          </div>
        </div>
      ) : null}
    </Card>
  );
}
