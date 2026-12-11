import { cva } from "class-variance-authority";
import type { ButtonSize, ButtonVariant } from "@/types";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-cta-gradient font-medium text-primary-foreground shadow-glow",
  outline: "border-2 border-primary bg-background text-foreground",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-[2.125rem] px-6 text-sm",
  sm: "h-10 px-8 text-base",
  md: "h-[3.125rem] px-10 text-base",
};

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-button transition-[filter,box-shadow] duration-300 ease-smooth hover:brightness-125 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: { variant: VARIANT_CLASSES, size: SIZE_CLASSES },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** Round 46px outlined control used for social links and the theme toggle. */
export const iconButtonClasses =
  "inline-flex size-[2.875rem] shrink-0 items-center justify-center rounded-full border-2 border-primary text-lavender transition-colors duration-300 ease-smooth hover:bg-lavender/10";
