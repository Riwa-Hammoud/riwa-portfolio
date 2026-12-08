import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { SkipLink } from "@/components/ui/SkipLink";
import { footerContent } from "@/data/footer";
import { navCta, navItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import type { PageShellProps } from "@/types";

/** Navbar, main landmark and footer shared by every page. */
export function PageShell({ children, mainClassName }: PageShellProps) {
  return (
    <>
      <SkipLink />
      <Navbar items={navItems} cta={navCta} />
      <main id="main" className={mainClassName}>
        {children}
      </main>
      <Footer site={siteConfig} content={footerContent} navItems={navItems} />
    </>
  );
}
