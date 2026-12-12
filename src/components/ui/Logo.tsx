import Image from "next/image";
import { cn } from "@/lib/cn";
import type { LogoProps } from "@/types";

const WORDMARK = { width: 384, height: 96 } as const;

/** The white "riwa" wordmark, drawn for the dark theme. The file is 3x the displayed height. */
export function Logo({ className }: LogoProps) {
  return (
    <Image
      src="/images/brand/riwa-wordmark.png"
      alt="Riwa"
      width={WORDMARK.width}
      height={WORDMARK.height}
      priority
      className={cn("h-7 w-auto select-none", className)}
    />
  );
}
