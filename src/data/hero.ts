import type { HeroContent, OrbitConfig } from "@/types";

export const heroContent: HeroContent = {
  greeting: "Hello, I am",
  name: "Riwa",
  titleLines: ["Mid-Senior", "Software Engineer"],
  subtitle: "Specializing in backend and infra",
  command: "$ Architecting the Backbone of a Connected {World}",
  cvLabel: "Download my CV",
  portrait: {
    src: "/images/riwa-portrait.png",
    alt: "Portrait of Riwa Hammoud",
    width: 611,
    height: 680,
  },
};

/**
 * Geometry taken from the Figma hero: a 611 x 680 portrait with three concentric
 * rings (500, 610 and 750 px wide) centred at (306, 516). Badge angles were
 * measured from their positions in the design.
 */
export const heroOrbit: OrbitConfig = {
  stage: { width: 611, height: 680 },
  center: { x: 306, y: 516 },
  rings: [250, 305, 375],
  items: [
    {
      id: "php",
      label: "PHP",
      icon: "php",
      ringIndex: 1,
      angle: 237.5,
      size: 60,
      aspect: 60 / 32,
      tile: "none",
      tone: "brand",
      rotate: -27.7,
    },
    {
      id: "mysql",
      label: "MySQL",
      icon: "mysql",
      ringIndex: 1,
      angle: 200.1,
      size: 42,
      tile: "rounded",
      tone: "contrast",
    },
    {
      id: "server",
      label: "Servers",
      icon: "server",
      ringIndex: 1,
      angle: 321.7,
      size: 42,
      tile: "none",
      tone: "muted",
    },
    {
      id: "docker",
      label: "Docker",
      icon: "docker",
      ringIndex: 1,
      angle: 348.2,
      size: 40,
      tile: "none",
      tone: "brand",
    },
    {
      id: "java",
      label: "Java",
      icon: "java",
      ringIndex: 2,
      angle: 305.4,
      size: 52,
      tile: "circle",
      tone: "brand",
    },
    {
      id: "postgresql",
      label: "PostgreSQL",
      icon: "postgresql",
      ringIndex: 2,
      angle: 221,
      size: 52,
      tile: "none",
      tone: "muted",
    },
    {
      id: "github",
      label: "GitHub",
      icon: "github",
      ringIndex: 2,
      angle: 186.4,
      size: 36,
      tile: "circle",
      tone: "muted",
    },
    {
      id: "nginx",
      label: "Nginx",
      icon: "nginx",
      ringIndex: 2,
      angle: 164.9,
      size: 36,
      tile: "none",
      tone: "brand",
    },
  ],
};
