import type { ContentBlock } from "@/types";

const WORDS_PER_MINUTE = 200;

/** "May 13, 2026" from an ISO date, independent of the reader's time zone. */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function blockText(block: ContentBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "cards":
      return block.items.map((item) => `${item.title} ${item.text}`).join(" ");
    default:
      return block.text;
  }
}

export function getReadingMinutes(blocks: ContentBlock[]): number {
  const words = blocks.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
