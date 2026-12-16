"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { DropdownProps } from "@/types";
import { AppLink } from "./AppLink";
import { Icon } from "./Icon";

/**
 * A menu of links opened by a button. Closes on Escape, on a click outside and on selection.
 * Arrow keys, Home and End move between the items.
 */
export function Dropdown({ label, menuLabel, items, className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    const menu = rootRef.current?.querySelector<HTMLElement>("[role=menu]");
    (menu?.querySelector<HTMLElement>("[aria-current=true]") ??
      menu?.querySelector<HTMLElement>("[role=menuitem]"))?.focus();

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const links = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]"));
    const index = links.indexOf(document.activeElement as HTMLElement);
    const move = (target: number) => {
      event.preventDefault();
      links[(target + links.length) % links.length]?.focus();
    };
    if (event.key === "ArrowDown") move(index + 1);
    else if (event.key === "ArrowUp") move(index - 1);
    else if (event.key === "Home") move(0);
    else if (event.key === "End") move(links.length - 1);
  };

  return (
    <div ref={rootRef} className={cn("min-w-0 sm:relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex max-w-full min-w-0 items-center gap-1 rounded-md py-2 text-foreground transition-colors duration-200 ease-smooth hover:text-blue-hover"
      >
        <span className="truncate">{label}</span>
        <Icon
          name="chevronDown"
          className={cn("size-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open ? (
        <ul
          id={menuId}
          role="menu"
          aria-label={menuLabel}
          onKeyDown={onMenuKeyDown}
          className="absolute inset-x-0 top-full z-50 mt-1 max-h-[60dvh] overflow-y-auto rounded-xl border border-glass-border bg-glass p-1.5 shadow-glass backdrop-blur-xl sm:inset-x-auto sm:left-0 sm:w-72"
        >
          {items.map((item) => (
            <li key={item.key} role="none">
              <AppLink
                href={item.href}
                role="menuitem"
                aria-current={item.current ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200 hover:bg-white/5 hover:text-blue-hover",
                  item.current ? "text-foreground" : "text-foreground/80",
                )}
              >
                <span>{item.label}</span>
                {item.current ? <Icon name="check" className="size-4 shrink-0 text-accent-soft" /> : null}
              </AppLink>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
