"use client";

import { useEffect, useId, useState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { ButtonLink } from "@/components/ui/Button";
import { iconButtonClasses } from "@/components/ui/button-variants";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { MobileMenuProps } from "@/types";

/** Full-screen navigation for screens below the desktop breakpoint. */
export function MobileMenu({ items, cta }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    // Close if the window grows to desktop width, where the menu is hidden.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };

    // Keep scrolling and focus off the page that the menu covers.
    const covered = document.querySelectorAll<HTMLElement>("main, footer");
    covered.forEach((element) => (element.inert = true));
    document.documentElement.style.overflow = "hidden";

    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      covered.forEach((element) => (element.inert = false));
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={iconButtonClasses}
      >
        <Icon name={isOpen ? "close" : "menu"} className="size-5" />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="fixed inset-x-0 top-0 -z-20 h-dvh overflow-y-auto bg-background"
      >
        <Container size="wide" className="flex min-h-full flex-col pt-24 pb-8">
          <nav aria-label="Mobile">
            <ul className="flex flex-col divide-y divide-glass-border">
              {items.map((item) => (
                <li key={item.href}>
                  <AppLink
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-5 font-display text-3xl font-semibold text-foreground transition-colors duration-300 ease-smooth hover:text-accent"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink
            href={cta.href}
            variant="primary"
            onClick={() => setIsOpen(false)}
            className="mt-auto w-full sm:hidden"
          >
            <Icon name="mail" className="size-4" />
            {cta.label}
          </ButtonLink>
        </Container>
      </div>
    </div>
  );
}
