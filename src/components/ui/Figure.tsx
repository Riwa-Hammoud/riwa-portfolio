import Image from "next/image";
import type { FigureProps } from "@/types";
import { Icon } from "./Icon";

/**
 * A screenshot or slide with a caption. Tapping it opens the full image in a new tab, where the
 * browser's own pinch-zoom works, because slides shrink too small to read on a phone.
 */
export function Figure({ src, alt, caption, width, height }: FigureProps) {
  return (
    <figure className="flex flex-col gap-3">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full size image: ${alt}`}
        className="group relative block overflow-hidden rounded-card border border-border transition-colors duration-200 ease-smooth hover:border-blue/50"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 800px) 760px, 92vw"
          className="h-auto w-full"
        />
        <span
          aria-hidden
          className="absolute right-2 bottom-2 inline-flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors duration-200 group-hover:text-blue-hover"
        >
          <Icon name="expand" className="size-4" />
        </span>
      </a>
      <figcaption className="text-sm leading-6 text-muted">{caption}</figcaption>
    </figure>
  );
}
