import type { SectionProps } from "@/types";

/** Semantic page section. The navbar offset is set on `html`. */
export function Section({ className, ...props }: SectionProps) {
  return <section className={className} {...props} />;
}
