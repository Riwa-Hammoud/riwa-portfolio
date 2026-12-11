import { cva } from "class-variance-authority";
import type { ButtonSize, ButtonVariant } from "@/types";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-button font-medium text-primary-foreground",
  ghost: "border border-glass-border text-foreground hover:bg-lavender/10",
  outline: "border-2 border-button-border bg-background text-foreground",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-[2.125rem] px-6 text-sm",
  sm: "h-10 px-8 text-base",
  md: "h-[3.125rem] px-10 text-base",
};

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-button transition-[filter] duration-300 ease-smooth hover:brightness-110 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: { variant: VARIANT_CLASSES, size: SIZE_CLASSES },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** Round 46px outlined control used for social links and the theme toggle. */
export const iconButtonClasses =
  "inline-flex size-[2.875rem] shrink-0 items-center justify-center rounded-full border-2 border-button-border text-lavender transition-colors duration-300 ease-smooth hover:bg-lavender/10";
