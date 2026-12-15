"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import type { TimelineProps } from "@/types";

/** Where on the screen the line has "arrived", as a share of the viewport height. */
const READING_LINE = 0.6;
/** The line starts at the first marker's centre. */
const START_OFFSET = 16;

/**
 * A vertical timeline that draws itself while the page scrolls. The line fills down to the
 * reading line and every `[data-timeline-marker]` inside lights up once the line reaches it.
 * With reduced motion, or before scripts run, the markers and line are simply shown.
 */
export function Timeline({ className, children }: TimelineProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    const markers = Array.from(list.querySelectorAll<HTMLElement>("[data-timeline-marker]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      const trackLength = height - START_OFFSET;
      const line = window.innerHeight * READING_LINE;
      const progress = reduced.matches
        ? 1
        : Math.min(Math.max((line - top - START_OFFSET) / trackLength, 0), 1);

      fill.style.transform = `scaleY(${progress})`;
      for (const marker of markers) {
        const { top: markerTop, height: markerHeight } = marker.getBoundingClientRect();
        const reached = reduced.matches || markerTop + markerHeight / 2 <= line;
        marker.toggleAttribute("data-reached", reached);
      }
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
  }, []);

  const track = "absolute top-4 bottom-0 left-[5px] w-px origin-top [mask-image:linear-gradient(to_bottom,black_calc(100%-64px),transparent)]";

  return (
    <div ref={listRef} className={cn("relative", className)}>
      <span aria-hidden className={cn(track, "bg-blue/20")} />
      <span
        ref={fillRef}
        aria-hidden
        className={cn(track, "bg-blue will-change-transform")}
        style={{ transform: "scaleY(0)" }}
      />
      <ol>{children}</ol>
    </div>
  );
}
