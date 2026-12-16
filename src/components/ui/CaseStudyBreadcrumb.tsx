"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { CaseStudyBreadcrumbProps } from "@/types";
import { AppLink } from "./AppLink";
import { Container } from "./Container";
import { Dropdown } from "./Dropdown";

/** Space below the bar's bottom edge at which a section counts as the one being read. */
const READING_OFFSET = 32;

/**
 * Sticky breadcrumb for a case study: Home / Project / Section. The section level stays hidden
 * while the inline table of contents is on screen, then appears and follows the active section.
 */
export function CaseStudyBreadcrumb({
  project,
  projects,
  sections,
  tocId,
}: CaseStudyBreadcrumbProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [pastToc, setPastToc] = useState(false);
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const barBottom = barRef.current?.getBoundingClientRect().bottom ?? 0;
      const toc = tocId ? document.getElementById(tocId) : null;
      const first = document.getElementById(sections[0]?.id ?? "");

      if (toc) setPastToc(toc.getBoundingClientRect().bottom < barBottom);
      else
        setPastToc(first ? first.getBoundingClientRect().top < barBottom + READING_OFFSET : false);

      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= barBottom + READING_OFFSET)
          current = section.id;
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections, tocId]);

  const activeTitle = sections.find((section) => section.id === activeId)?.title ?? "";

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-20 bg-background"
      />
      <div ref={barRef} className="sticky top-[4.5rem] z-40 bg-background pt-2 pb-3">
        <Container size="narrow" className="relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 items-center gap-2 text-sm">
              <li className="shrink-0">
                <AppLink
                  href="/"
                  className="inline-flex min-h-10 items-center text-muted transition-colors duration-200 ease-smooth hover:text-blue-hover"
                >
                  Home
                </AppLink>
              </li>
              <li aria-hidden className="shrink-0 text-muted/50">
                /
              </li>
              <li className="flex min-w-0 shrink">
                <Dropdown label={project.title} menuLabel="Switch case study" items={projects} />
              </li>
              <li
                aria-hidden={!pastToc}
                inert={!pastToc}
                className={cn(
                  "flex min-w-0 flex-1 items-center gap-2 transition-[opacity,visibility,transform] duration-300 ease-smooth motion-reduce:transition-none",
                  pastToc
                    ? "visible translate-x-0 opacity-100"
                    : "invisible -translate-x-1 opacity-0",
                )}
              >
                <span aria-hidden className="shrink-0 text-muted/50">
                  /
                </span>
                <Dropdown
                  label={activeTitle}
                  menuLabel="Jump to a section"
                  items={sections.map((section) => ({
                    key: section.id,
                    label: section.title,
                    href: `#${section.id}`,
                    current: section.id === activeId,
                  }))}
                />
              </li>
            </ol>
          </nav>
        </Container>
      </div>
    </>
  );
}
