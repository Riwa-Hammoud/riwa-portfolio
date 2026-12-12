import type { HeroContent } from "@/types";

export const heroContent: HeroContent = {
  greeting: "Hello, I am",
  name: "Riwa Hammoud",
  titleLines: ["Software Engineer"],
  subtitle: [
    {
      text: "I specialize in backend engineering and infrastructure, building multi-tenant SaaS platforms from database architecture to production deployment.",
    },
  ],
  workCta: { label: "View my work", href: "/#projects" },
  cvLabel: "Download my CV",
  portrait: {
    src: "/images/riwa-portrait.png",
    alt: "Portrait of Riwa Hammoud",
    width: 947,
    height: 1056,
  },
};
