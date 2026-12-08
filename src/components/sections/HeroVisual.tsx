import type { CSSProperties } from "react";
import Image from "next/image";
import { toStageUnits } from "@/lib/orbit";
import type { HeroVisualProps } from "@/types";
import { OrbitBadge } from "./OrbitBadge";

/**
 * Portrait with concentric rings and technology badges. The stage keeps the
 * design's 611 x 680 ratio and every child is sized in container units, so the
 * whole composition scales together. On desktop its width is also capped by the
 * viewport height, which keeps the hero from outgrowing short screens.
 */
export function HeroVisual({ portrait, orbit }: HeroVisualProps) {
  const { stage, center, rings, items } = orbit;

  return (
    <div
      className="enter-fade [container-type:inline-size] relative w-full max-w-[30rem] justify-self-center lg:max-w-[clamp(20rem,calc((100svh-9rem)*var(--stage-ratio)),30rem)] lg:justify-self-end"
      style={
        {
          aspectRatio: `${stage.width} / ${stage.height}`,
          "--stage-ratio": stage.width / stage.height,
          "--enter-delay": "150ms",
        } as CSSProperties
      }
    >
      {/* Purely decorative; the list below tells assistive tech which technologies appear. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {rings.map((radius) => (
          <span
            key={radius}
            className="absolute rounded-full border border-orbit"
            style={{
              left: toStageUnits(center.x - radius, stage.width),
              top: toStageUnits(center.y - radius, stage.width),
              width: toStageUnits(radius * 2, stage.width),
              height: toStageUnits(radius * 2, stage.width),
            }}
          />
        ))}

        <div
          className="absolute size-0"
          style={{
            left: toStageUnits(center.x, stage.width),
            top: toStageUnits(center.y, stage.width),
          }}
        >
          {items.map((item) => (
            <OrbitBadge key={item.id} item={item} orbit={orbit} />
          ))}
        </div>
      </div>

      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.id}>{item.label}</li>
        ))}
      </ul>

      <Image
        src={portrait.src}
        alt={portrait.alt}
        fill
        priority
        sizes="(min-width: 1024px) 480px, 100vw"
        className="z-10 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)] object-contain object-bottom"
      />
    </div>
  );
}
