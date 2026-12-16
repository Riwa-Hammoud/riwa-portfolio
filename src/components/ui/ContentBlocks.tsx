import { cn } from "@/lib/cn";
import type { ContentBlock, ContentBlocksProps } from "@/types";
import { Callout } from "./Callout";
import { Card } from "./Card";
import { DataTable } from "./DataTable";
import { DecisionList } from "./DecisionList";
import { Figure } from "./Figure";
import { FlowDiagram } from "./FlowDiagram";
import { StatGrid } from "./StatGrid";

function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={index} className="text-base leading-7 text-foreground">
          {block.text}
        </p>
      );
    case "heading":
      return (
        <h3 key={index} className="mt-2 text-title font-semibold text-foreground">
          {block.text}
        </h3>
      );
    case "quote":
      return (
        <blockquote
          key={index}
          className="border-l-2 border-accent pl-4 text-base leading-7 text-lavender"
        >
          {block.text}
        </blockquote>
      );
    case "list":
      return (
        <ul
          key={index}
          className="flex list-disc flex-col gap-2 pl-5 text-base leading-7 text-foreground marker:text-accent-soft"
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <ul key={index} className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item) => (
            <Card key={item.title} as="li" className="flex flex-col gap-2 p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-6 text-muted">{item.text}</p>
            </Card>
          ))}
        </ul>
      );
    case "flow":
      return <FlowDiagram key={index} label={block.label} caption={block.caption} stages={block.stages} />;
    case "stats":
      return <StatGrid key={index} items={block.items} />;
    case "table":
      return <DataTable key={index} caption={block.caption} columns={block.columns} rows={block.rows} />;
    case "decisions":
      return <DecisionList key={index} items={block.items} />;
    case "callout":
      return <Callout key={index} label={block.label} text={block.text} />;
    case "figure":
      return (
        <Figure
          key={index}
          src={block.src}
          alt={block.alt}
          caption={block.caption}
          width={block.width}
          height={block.height}
          bare={block.bare}
        />
      );
  }
}

/** Renders paragraphs, lists, quotes and card grids with one consistent vertical rhythm. */
export function ContentBlocks({ blocks, className }: ContentBlocksProps) {
  return <div className={cn("flex flex-col gap-4", className)}>{blocks.map(renderBlock)}</div>;
}
