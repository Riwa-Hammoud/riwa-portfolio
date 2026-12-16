import type { JumpNavProps } from "@/types";
import { AppLink } from "./AppLink";

/** Section shortcuts. A single scrolling row on phones (with a fade on the edge), wrapping on desktop. */
export function JumpNav({ items }: JumpNavProps) {
  return (
    <nav aria-label="On this page">
      <ul
        className="-mx-(--spacing-gutter) flex snap-x scroll-px-(--spacing-gutter) gap-2 overflow-x-auto px-(--spacing-gutter) pb-1 [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_calc(100%-2rem),transparent)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="shrink-0 snap-start">
            <AppLink
              href={`#${item.id}`}
              className="block rounded-full border border-white/10 bg-white/4 px-3.5 py-2.5 text-sm whitespace-nowrap text-foreground/80 transition-colors hover:border-blue/50 hover:text-blue-hover"
            >
              {item.title}
            </AppLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
