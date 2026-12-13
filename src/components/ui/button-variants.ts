import { cva } from "class-variance-authority";
import type { ButtonVariant } from "@/types";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-button text-primary-foreground hover:bg-button-hover",
  secondary: "glow-outline border-transparent bg-transparent text-foreground",
};

/** Hover, press and timing shared by every button-shaped control. */
const INTERACTION_CLASSES =
  "transition-[background-color,border-color,color,scale] duration-200 ease-smooth active:scale-[0.98]";

export const buttonVariants = cva(
  `inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-button border px-8 text-base font-medium whitespace-nowrap ${INTERACTION_CLASSES}`,
  { variants: { variant: VARIANT_CLASSES }, defaultVariants: { variant: "primary" } },
);

/** Round 44px control for social links and the mobile menu, styled like the secondary button. */
export const iconButtonClasses = `inline-flex size-11 shrink-0 items-center justify-center rounded-full border ${VARIANT_CLASSES.secondary} ${INTERACTION_CLASSES}`;

/** Every text link and text toggle: 24px tap height, color change on hover. Add the color and size. */
export const textLinkClasses =
  "group inline-flex min-h-6 w-fit items-center gap-1 transition-colors duration-200 ease-smooth hover:text-foreground";

/** Arrows beside a label move slightly when their `group` parent is hovered. */
const ARROW_MOTION = "size-4 transition-transform duration-200 ease-smooth";

export const arrowNudge = {
  right: `${ARROW_MOTION} motion-safe:group-hover:translate-x-1`,
  left: `${ARROW_MOTION} motion-safe:group-hover:-translate-x-1`,
  upRight: `${ARROW_MOTION} motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5`,
};
