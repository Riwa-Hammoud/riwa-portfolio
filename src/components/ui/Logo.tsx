import Image from "next/image";
import { cn } from "@/lib/cn";
import type { LogoProps } from "@/types";

const SIZE_CLASSES = "h-auto w-[5.5rem] sm:w-[7.375rem]";

/** The RH mark. Dark uses the neon version from Figma, light a flat purple one. */
export function Logo({ className, priority = false }: LogoProps) {
  return (
    <>
      <Image
        src="/images/logo.svg"
        alt="Riwa Hammoud logo"
        width={118}
        height={76}
        priority={priority}
        className={cn(SIZE_CLASSES, "hidden dark:block", className)}
      />
      <Image
        src="/images/logo-light.svg"
        alt="Riwa Hammoud logo"
        width={118}
        height={76}
        priority={priority}
        className={cn(SIZE_CLASSES, "dark:hidden", className)}
      />
    </>
  );
}
