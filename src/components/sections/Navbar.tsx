import { AppLink } from "@/components/ui/AppLink";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { NavbarProps } from "@/types";
import { MobileMenu } from "./MobileMenu";

export function Navbar({ items, cta }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur-md">
      <Container size="wide" className="flex h-20 items-center justify-between gap-4">
        <AppLink href="/" className="shrink-0">
          <Logo />
        </AppLink>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-x-8 xl:gap-x-14">
            {items.map((item) => (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  className="relative inline-block p-2.5 font-medium text-lavender transition-colors duration-300 ease-smooth after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 after:ease-smooth hover:text-foreground hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ButtonLink href={cta.href} variant="outline" size="sm" className="hidden sm:inline-flex">
            {cta.label}
          </ButtonLink>
          <MobileMenu items={items} cta={cta} />
        </div>
      </Container>
    </header>
  );
}
