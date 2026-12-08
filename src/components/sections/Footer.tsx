import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { FooterProps } from "@/types";

const LINK_CLASSES = "text-lavender transition-colors duration-300 ease-smooth hover:text-accent";

export function Footer({ site, content, navItems }: FooterProps) {
  const { brandName, bio, navigationHeading, contactHeading, copyrightOwner } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-section rounded-t-3xl bg-surface">
      <Container size="wide" className="flex flex-col gap-10 py-8 lg:gap-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem_13.5rem]">
          <div className="flex max-w-lg flex-col gap-4">
            <AppLink href="/" className="w-fit">
              <Logo />
            </AppLink>
            <p className="font-display text-title font-semibold text-foreground uppercase">
              {brandName}
            </p>
            <p className="text-base text-lavender">{bio}</p>
          </div>

          <nav aria-labelledby="footer-navigation-heading" className="flex flex-col gap-4">
            <h2 id="footer-navigation-heading" className="text-xl font-semibold text-accent">
              {navigationHeading}
            </h2>
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <AppLink href={item.href} className={LINK_CLASSES}>
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-accent">{contactHeading}</h2>
            <address className="flex flex-col gap-3 not-italic">
              <AppLink href={site.phoneHref} className={LINK_CLASSES}>
                {site.phone}
              </AppLink>
              <AppLink href={site.emailHref} className={`${LINK_CLASSES} break-all`}>
                {site.email}
              </AppLink>
              <SocialLinks links={site.socialLinks} variant="plain" className="gap-2" />
            </address>
          </div>
        </div>

        <hr className="border-border" />

        <p className="pb-2 text-center font-display text-base font-semibold text-foreground">
          Copyright© {year} {copyrightOwner}. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}
