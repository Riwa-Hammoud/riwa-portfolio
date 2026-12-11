import type { HeroContent } from "@/types";

export const heroContent: HeroContent = {
  greeting: "Hello, I am",
  name: "Riwa Hammoud",
  titleLines: ["Software", "Engineer"],
  subtitle: [
    { text: "Specializing in " },
    { text: "backend and infra", highlight: true },
    { text: ". I build " },
    { text: "multi-tenant SaaS platforms", highlight: true },
    { text: ", from schema design to production deploys." },
  ],
  workCta: { label: "View my work", href: "/#projects" },
  cvLabel: "Download my CV",
  portrait: {
    src: "/images/riwa-portrait.png",
    alt: "Portrait of Riwa Hammoud",
    width: 611,
    height: 680,
  },
};
