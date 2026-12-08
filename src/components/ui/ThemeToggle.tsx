"use client";

import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";
import { iconButtonClasses } from "./button-variants";
import { Icon } from "./Icon";

/** Switches between dark and light. Icons swap with CSS so there is no hydration flash. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(iconButtonClasses, "size-10", className)}
    >
      <Icon name="sun" className="hidden size-5 dark:block" />
      <Icon name="moon" className="size-5 dark:hidden" />
    </button>
  );
}
