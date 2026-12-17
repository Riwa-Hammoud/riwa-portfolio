import { AppLink } from "@/components/ui/AppLink";
import { textLinkClasses } from "@/components/ui/button-variants";
import { Container } from "@/components/ui/Container";
import { HomeLink } from "@/components/ui/HomeLink";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { cn } from "@/lib/cn";
import type { FooterProps } from "@/types";

const LINK_CLASSES = cn(textLinkClasses, "text-muted");

export function Footer({ site, content, navItems }: FooterProps) {
  const { bio, navigationHeading, contactHeading, copyrightOwner } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-section rounded-t-3xl bg-surface">
      <Container size="wide" className="flex flex-col gap-8 py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem_13.5rem]">
          <div className="flex max-w-lg flex-col gap-4">
            <HomeLink className="w-fit" aria-label="Riwa Hammoud, back to the top">
              <Logo />
            </HomeLink>
            <p className="text-base text-muted">{bio}</p>
          </div>

          <nav aria-labelledby="footer-navigation-heading" className="flex flex-col gap-4">
            <h2 id="footer-navigation-heading" className="text-title font-semibold text-foreground">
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
            <h2 className="text-title font-semibold text-foreground">{contactHeading}</h2>
            <address className="flex flex-col gap-3 not-italic">
              <AppLink href={site.phoneHref} className={LINK_CLASSES}>
                {site.phone}
              </AppLink>
              <AppLink href={site.emailHref} className={`${LINK_CLASSES} break-all`}>
                {site.email}
              </AppLink>
              <SocialLinks links={site.socialLinks} className="mt-1" />
            </address>
          </div>
        </div>

        <hr className="border-border" />

        <p className="text-center text-sm text-muted">
          Copyright © {year} {copyrightOwner}. All rights reserved
        </p>
      </Container>
    </footer>
  );
}
