"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

const MODES = ["system", "light", "dark"] as const;
type Mode = (typeof MODES)[number];

const MODE_NAMES: Record<Mode, string> = { system: "auto", light: "light", dark: "dark" };

const subscribe = () => () => {};

/** A sun and a moon split by a diagonal line: follow the device theme. */
function AutoIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M21 3 3 21" />
      <path d="M8 12.5A4 4 0 0 1 12.500 8" />
      <path d="M8 2v1.500M2 8h1.500M3.800 3.800l1 1M13.500 3.500l-.7 1M3.500 13.500l1-.7" />
      <path d="M20.500 15.500a4.500 4.500 0 0 1-5-5.5 5.500 5.500 0 1 0 5 5.500Z" />
    </svg>
  );
}

/** One button that cycles through auto, light and dark. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  // The saved choice is only known in the browser; render the default until then.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const mode: Mode = (mounted && MODES.find((value) => value === theme)) || "system";
  const next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];

  return (
    <button
      type="button"
      aria-label={`Theme: ${MODE_NAMES[mode]}. Switch to ${MODE_NAMES[next]}`}
      onClick={() => setTheme(next)}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-toggle text-accent-soft transition-[filter] duration-300 ease-smooth hover:brightness-125",
        className,
      )}
    >
      {mode === "system" ? (
        <AutoIcon />
      ) : (
        <Icon name={mode === "light" ? "sun" : "moon"} className="size-5" />
      )}
    </button>
  );
}
