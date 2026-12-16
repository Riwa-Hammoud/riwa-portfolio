import type { DecisionListProps } from "@/types";
import { Card } from "./Card";

/** Each decision reads in the same order: what I chose, why, and what it cost. */
export function DecisionList({ items }: DecisionListProps) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <Card key={item.title} as="li" className="flex flex-col gap-3 p-5 md:p-6">
          <h3 className="font-display text-lg leading-snug font-semibold text-foreground">
            {item.title}
          </h3>
          <p className="text-base leading-7 text-foreground">{item.decision}</p>
          <p className="text-sm leading-6 text-muted">
            <span className="font-medium text-foreground/80">Why: </span>
            {item.why}
          </p>
          {item.considered ? (
            <p className="text-sm leading-6 text-muted">
              <span className="font-medium text-foreground/80">Considered: </span>
              {item.considered}
            </p>
          ) : null}
          {item.tradeoff ? (
            <p className="text-sm leading-6 text-muted">
              <span className="font-medium text-foreground/80">Trade-off: </span>
              {item.tradeoff}
            </p>
          ) : null}
        </Card>
      ))}
    </ul>
  );
}
