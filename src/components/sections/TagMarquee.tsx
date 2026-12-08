import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import type { MarqueeRowConfig, TagMarqueeProps } from "@/types";

/** The track holds three identical copies, so moving it by a third loops seamlessly. */
const COPIES_PER_ROW = 3;

/** Starts the list at `startAt` so neighbouring rows do not line up. */
function rotateTags(tags: string[], startAt: number): string[] {
  return [...tags.slice(startAt), ...tags.slice(0, startAt)];
}

function MarqueeRow({ tags, row }: { tags: string[]; row: MarqueeRowConfig }) {
  const rotated = rotateTags(tags, row.startAt);

  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track flex w-max"
        style={
          {
            "--marquee-name": row.direction === "left" ? "marquee-left" : "marquee-right",
            "--marquee-duration": `${row.duration}s`,
          } as CSSProperties
        }
      >
        {Array.from({ length: COPIES_PER_ROW }, (_, copy) => (
          <div key={copy} className="flex shrink-0 gap-4 pr-4">
            {rotated.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TagMarquee({ content }: TagMarqueeProps) {
  const { label, tags, rows } = content;

  return (
    <section aria-label={label}>
      {/* The repeated pills are decoration, so assistive tech gets the list once. */}
      <ul className="sr-only">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <Container
        size="wide"
        aria-hidden="true"
        className="flex flex-col gap-6 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      >
        {rows.map((row, index) => (
          <MarqueeRow key={index} tags={tags} row={row} />
        ))}
      </Container>
    </section>
  );
}
