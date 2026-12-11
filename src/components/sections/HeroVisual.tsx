import type { CSSProperties } from "react";
import Image from "next/image";
import type { HeroVisualProps } from "@/types";

/**
 * Portrait with a halo shaped from the figure itself. On desktop the width is also
 * capped by the viewport height, which keeps the hero from outgrowing short screens.
 */
export function HeroVisual({ portrait }: HeroVisualProps) {
  const { src, alt, width, height } = portrait;

  return (
    <div
      className="enter-fade relative w-full max-w-[30rem] justify-self-center lg:max-w-[clamp(20rem,calc((100svh-5.75rem)*var(--portrait-ratio)),50rem)] lg:self-end lg:justify-self-end"
      style={
        {
          aspectRatio: `${width} / ${height}`,
          "--portrait-ratio": width / height,
          "--enter-delay": "150ms",
        } as CSSProperties
      }
    >
      {/* Offsets match the padding baked into the aura image around the portrait. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-1/4 -top-1/5 bottom-0 bg-aura"
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 800px, 100vw"
        className="z-10 [mask-image:linear-gradient(to_bottom,#000_95%,transparent)] object-contain object-bottom"
      />
    </div>
  );
}
