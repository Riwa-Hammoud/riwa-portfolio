import type { OrbitConfig, OrbitItem } from "@/types";

/**
 * Converts design pixels into container query width units, so the portrait and
 * everything around it scale together with the width of the hero stage.
 */
export function toStageUnits(px: number, stageWidth: number): string {
  return `${(px / stageWidth) * 100}cqw`;
}

/** Position of a badge relative to the centre of the rings, in design pixels. */
export function getBadgeOffset(item: OrbitItem, orbit: OrbitConfig): { x: number; y: number } {
  const radius = orbit.rings[item.ringIndex];
  const radians = (item.angle * Math.PI) / 180;

  return { x: radius * Math.cos(radians), y: radius * Math.sin(radians) };
}
