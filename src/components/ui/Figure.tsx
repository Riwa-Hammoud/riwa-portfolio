"use client";

import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { FigureProps } from "@/types";
import { Icon } from "./Icon";

/**
 * A screenshot or chart with a caption. Tapping it opens the image large on the same page, in a
 * native dialog: Escape closes it, and so do the close button and a click outside the image. The
 * image always fits the screen width, so the page never scrolls sideways; tall images scroll down.
 */
export function Figure({ src, alt, caption, width, height, bare }: FigureProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <figure className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Enlarge image: ${alt}`}
        className={cn(
          "group relative block w-full cursor-zoom-in overflow-hidden transition-colors duration-200 ease-smooth",
          bare ? "rounded-full" : "rounded-card border border-border hover:border-blue/50",
        )}
      >
        <Image
          src={src}
          alt=""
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
      </button>
      <figcaption className="text-sm leading-6 text-muted">{caption}</figcaption>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 backdrop:bg-black/90 open:flex"
      >
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          className="flex size-full overflow-y-auto overflow-x-hidden p-4 pt-16 sm:p-10"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            className="m-auto h-auto w-full max-w-full rounded-card sm:max-h-full sm:w-auto sm:object-contain"
          />
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close image"
          className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full border border-glass-border bg-glass text-foreground backdrop-blur-xl transition-colors duration-200 hover:text-blue-hover"
        >
          <Icon name="close" className="size-5" />
        </button>
      </dialog>
    </figure>
  );
}
