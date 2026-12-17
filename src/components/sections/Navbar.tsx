import { AppLink } from "@/components/ui/AppLink";
import { ButtonLink } from "@/components/ui/Button";
import { HomeLink } from "@/components/ui/HomeLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import type { NavbarProps } from "@/types";
import { MobileMenu } from "./MobileMenu";

export function Navbar({ items, cta }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 flex h-20 items-center">
      <Container size="wide">
        <div className="relative grid h-16 grid-cols-[1fr_auto] items-center gap-4 rounded-full border border-glass-border px-3 lg:grid-cols-[1fr_auto_1fr]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-full bg-glass shadow-glass backdrop-blur-xl backdrop-saturate-150"
          />
          <HomeLink className="ml-3 shrink-0 justify-self-start lg:ml-5" aria-label="Riwa Hammoud, back to the top">
            <Logo />
          </HomeLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-x-6 xl:gap-x-14">
              {items.map((item) => (
                <li key={item.href}>
                  <AppLink
                    href={item.href}
                    className="relative inline-block p-2.5 font-medium text-lavender transition-colors duration-300 ease-smooth after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-blue after:transition-transform after:duration-300 after:ease-smooth hover:text-foreground hover:after:scale-x-100 focus-visible:after:scale-x-100"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 justify-self-end">
            <ButtonLink href={cta.href} variant="secondary" className="hidden sm:inline-flex">
              <Icon name="mail" className="size-4" />
              {cta.label}
            </ButtonLink>
            <MobileMenu items={items} cta={cta} />
          </div>
        </div>
      </Container>
    </header>
  );
}
