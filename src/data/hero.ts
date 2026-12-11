import type { HeroContent } from "@/types";

export const heroContent: HeroContent = {
  greeting: "Hello, I am",
  name: "Riwa Hammoud",
  titleLines: ["Software", "Engineer"],
  subtitle: "Specializing in backend and infrastructure",
  tagline: "I build multi-tenant SaaS platforms, from schema design to production deploys.",
  workCta: { label: "View my work", href: "/#projects" },
  cvLabel: "Download my CV",
  portrait: {
    src: "/images/riwa-portrait.png",
    alt: "Portrait of Riwa Hammoud",
    width: 611,
    height: 680,
  },
};
