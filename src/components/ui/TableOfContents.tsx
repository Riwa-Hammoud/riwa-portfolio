import type { TableOfContentsProps } from "@/types";
import { AppLink } from "./AppLink";

export const TOC_ID = "toc";

/** A numbered list of the page's sections, so it reads as a guide and not as a row of filters. */
export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <nav
      id={TOC_ID}
      aria-labelledby="toc-heading"
      className="flex flex-col gap-2 rounded-card border border-border bg-card p-5"
    >
      <p id="toc-heading" className="text-title font-semibold text-foreground">
        On this page
      </p>
      <ol className="grid gap-x-8 md:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.id}>
            <AppLink
              href={`#${item.id}`}
              className="group flex min-h-10 items-center gap-3 text-base text-blue transition-colors duration-200 ease-smooth hover:text-blue-hover"
            >
              <span aria-hidden className="w-5 text-sm text-muted tabular-nums">
                {index + 1}
              </span>
              {item.title}
            </AppLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
