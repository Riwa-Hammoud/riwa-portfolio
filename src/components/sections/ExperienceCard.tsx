"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { AppLink } from "@/components/ui/AppLink";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { ExperienceCardProps } from "@/types";

/** One job: summary and stack up front, highlights behind a toggle that starts closed. */
export function ExperienceCard({ experience, showLabel, hideLabel }: ExperienceCardProps) {
  const { role, company, location, period, employmentType, workMode, summary, highlights, tech, link } =
    experience;
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <Card
      as="article"
      className="p-6 transition-colors duration-300 ease-smooth hover:border-blue/50"
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-title font-semibold text-foreground">{role}</h3>
          <p className="text-sm text-muted">
            {company} • {location}
          </p>
        </div>

        <p className="text-sm text-muted">
          {[period, employmentType, workMode].filter(Boolean).join(" • ")}
        </p>

        <p className="mt-2 leading-relaxed text-foreground">{summary}</p>

        <ul aria-label="Technologies" className="mt-1 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-white/10 bg-white/4 px-2.5 py-1 text-xs text-foreground/80"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => setIsOpen((open) => !open)}
            className="flex min-h-11 w-fit items-center gap-1 text-sm text-muted transition-colors duration-300 ease-smooth hover:text-foreground"
          >
            {isOpen ? hideLabel : showLabel}
            <Icon name={isOpen ? "chevronUp" : "chevronDown"} className="size-4" />
          </button>

          {link ? (
            <AppLink
              href={link.href}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-blue transition-colors duration-300 ease-smooth hover:text-foreground"
            >
              {link.label}
              <Icon name="arrowUpRight" className="size-4" />
            </AppLink>
          ) : null}
        </div>
      </div>

      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows,margin] duration-300 ease-smooth",
          isOpen ? "mt-3 grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden" inert={!isOpen}>
          <ul className="flex list-disc flex-col gap-3 pl-5 leading-relaxed text-foreground/75 marker:text-muted/60">
            {highlights.map(({ label, text }) => (
              <li key={text}>
                {label ? <span className="font-semibold text-foreground">{label}: </span> : null}
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
