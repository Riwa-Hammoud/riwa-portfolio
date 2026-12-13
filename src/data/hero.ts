import type { HeroContent } from "@/types";

export const heroContent: HeroContent = {
  greeting: "Hello, I'm",
  name: "Riwa Hammoud",
  titleLines: ["Software Engineer"],
  subtitle: [
    {
      text: "I build the backend of multi-tenant SaaS products: data models, APIs, authentication, and the infrastructure that gets them to production.",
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
