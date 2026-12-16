import Image from "next/image";
import type { FigureProps } from "@/types";

/** A screenshot or photo with a caption. Width and height keep the layout from jumping. */
export function Figure({ src, alt, caption, width, height }: FigureProps) {
  return (
    <figure className="flex flex-col gap-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 800px) 760px, 92vw"
        className="h-auto w-full rounded-card border border-border"
      />
      <figcaption className="text-sm leading-6 text-muted">{caption}</figcaption>
    </figure>
  );
}
