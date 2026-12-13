"use client";

import { useEffect } from "react";

const SELECTOR = ".glow-outline";

/**
 * One document listener for every `.glow-outline` control, so the buttons stay
 * server components. It tracks the pointer and marks the pressed button, which
 * also covers touch screens where there is no hover.
 */
export function PointerGlow() {
  useEffect(() => {
    let pressed: HTMLElement | null = null;

    const track = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>(SELECTOR);
      if (!target) return null;
      const { left, top, width } = target.getBoundingClientRect();
      const x = Math.min(Math.max((event.clientX - left) / width, 0), 1);
      target.style.setProperty("--glow-x", x.toFixed(3));
      target.style.setProperty("--glow-y", `${event.clientY - top}px`);
      return target;
    };

    const press = (event: PointerEvent) => {
      pressed = track(event);
      pressed?.setAttribute("data-pressed", "");
    };

    const release = () => {
      pressed?.removeAttribute("data-pressed");
      pressed = null;
    };

    document.addEventListener("pointermove", track, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    document.addEventListener("pointerup", release);
    document.addEventListener("pointercancel", release);
    return () => {
      document.removeEventListener("pointermove", track);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", release);
    };
  }, []);

  return null;
}
