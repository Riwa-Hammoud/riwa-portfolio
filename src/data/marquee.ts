import type { MarqueeContent } from "@/types";

export const marqueeContent: MarqueeContent = {
  label: "Engineering principles",
  tags: [
    "Technical debt reduction",
    "Separation of concerns",
    "Domain-driven design",
    "Event-driven architecture",
    "Data consistency",
    "ACID compliance",
    "SOLID principles",
  ],
  rows: [
    { startAt: 0, duration: 70, direction: "left" },
    { startAt: 6, duration: 85, direction: "right" },
    { startAt: 0, duration: 75, direction: "left" },
  ],
};
