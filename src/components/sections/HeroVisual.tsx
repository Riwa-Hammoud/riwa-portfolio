import type { CSSProperties } from "react";
import Image from "next/image";
import type { HeroVisualProps } from "@/types";
import { HeroRobot } from "./HeroRobot";

/**
 * Portrait plus the animated robot on its shoulder; the ambient colour belongs to the hero
 * background. The photo file has the robot removed, HeroRobot draws it back from layers.
 * On desktop the width is capped by the viewport height, so the hero never outgrows
 * short screens. The sideways shift is the empty margin in the photo file (11.4%) less
 * the navbar padding, which puts the arm under the navbar button. Recheck it if the
 * photo changes.
 */
export function HeroVisual({ portrait }: HeroVisualProps) {
  const { src, alt, width, height } = portrait;

  return (
    <div
      className="enter-fade relative w-full max-w-[30rem] justify-self-center lg:w-[94%] lg:max-w-[clamp(19rem,calc((100svh-5.75rem)*var(--portrait-ratio)*0.94),47rem)] lg:translate-x-[calc(11.4%_-_0.8125rem)] lg:self-end lg:justify-self-end"
      style={
        {
          aspectRatio: `${width} / ${height}`,
          "--portrait-ratio": width / height,
          "--enter-delay": "150ms",
        } as CSSProperties
      }
    >
      <div className="absolute inset-0 z-10">
        {/* The photo sits 15px low; the fade stays on the hero's floor. */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_95%,transparent)]">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 800px, 100vw"
            className="translate-y-[15px] object-contain object-bottom"
          />
        </div>
        {/* Same 15px drop as the photo, outside the fade mask so the robot never dims. */}
        <div className="absolute inset-0 translate-y-[15px] [container-type:inline-size]">
          <HeroRobot />
        </div>
      </div>
    </div>
  );
}
