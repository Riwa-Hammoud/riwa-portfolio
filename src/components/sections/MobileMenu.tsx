"use client";

import { useEffect, useId, useState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { ButtonLink } from "@/components/ui/Button";
import { iconButtonClasses } from "@/components/ui/button-variants";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { MobileMenuProps } from "@/types";

/** Navigation drawer for screens below the desktop breakpoint. */
export function MobileMenu({ items, cta }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(iconButtonClasses, "size-10")}
      >
        <Icon name={isOpen ? "close" : "menu"} className="size-5" />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-b border-border bg-background shadow-lg"
      >
        <Container size="wide" className="py-4">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {items.map((item) => (
                <li key={item.href}>
                  <AppLink
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 font-medium text-lavender transition-colors duration-300 ease-smooth hover:text-accent"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink
            href={cta.href}
            variant="outline"
            size="sm"
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full sm:hidden"
          >
            {cta.label}
          </ButtonLink>
        </Container>
      </div>
    </div>
  );
}
